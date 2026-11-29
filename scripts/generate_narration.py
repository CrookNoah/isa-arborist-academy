#!/usr/bin/env python3
"""
Generate studio-quality Kokoro-82M neural narration MP3s + exact millisecond
word-level timestamp manifests for all 10 ISA Certified Arborist study chapters.
"""

import json
import os
import re
import subprocess
import tempfile
import time
from pathlib import Path

import numpy as np
import torch
from kokoro import KPipeline

PROJECT_ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = PROJECT_ROOT / "public" / "audio"
AUDIO_DIR.mkdir(parents=True, exist_ok=True)

SAMPLE_RATE = 24000
VOICE = "af_heart"  # Top-rated studio natural voice cached locally


def clean_for_speech(text: str) -> str:
    """Make technical arboriculture notation read naturally without breaking word alignment."""
    s = text
    s = s.replace("®", "")
    s = s.replace("CO₂", "CO2").replace("O₂", "O2").replace("H₂O", "H2O")
    s = s.replace("PM₂.₅", "PM2.5").replace("O₃", "O3").replace("NO₂", "NO2")
    s = s.replace("P₂O₅", "P2O5").replace("K₂O", "K2O")
    s = s.replace("Ca²⁺", "calcium").replace("Mg²⁺", "magnesium").replace("K⁺", "potassium").replace("NH₄⁺", "ammonium")
    s = s.replace("ft²", "square feet").replace("°F", "degrees Fahrenheit").replace("°", " degrees")
    s = s.replace("≤", "at most").replace("≥", "at least").replace("→", "leads to")
    s = s.replace("×", "times").replace("÷", "divided by").replace("~", "about ")
    s = s.replace("—", ", ").replace("–", " to ")
    s = re.sub(r"\s+", " ", s).strip()
    return s


def extract_chapters() -> list[dict]:
    """Use bun to export STUDY_CHAPTERS + DOMAINS directly from TypeScript."""
    cmd = [
        "bun",
        "-e",
        """
        import { DOMAINS } from './src/data/domains.ts';
        import { STUDY_CHAPTERS } from './src/data/studyGuide.ts';
        const dMap = Object.fromEntries(DOMAINS.map(d => [d.id, d]));
        const out = STUDY_CHAPTERS.map(ch => {
          const dom = dMap[ch.domainId];
          const blocks = [];
          blocks.push({ id: 'header', kind: 'title', pauseAfter: 0.55, text: `Domain ${dom.number}: ${dom.name}.` });
          blocks.push({ id: 'overview', kind: 'overview', pauseAfter: 0.55, text: ch.overview });
          ch.sections.forEach((sec, sIdx) => {
            blocks.push({ id: `sec-${sIdx}-title`, kind: 'section-title', pauseAfter: 0.42, text: `${sIdx + 1}. ${sec.title}.` });
            blocks.push({ id: `sec-${sIdx}-summary`, kind: 'summary', pauseAfter: 0.38, text: sec.summary });
            sec.keyPoints.forEach((pt, pIdx) => {
              blocks.push({ id: `sec-${sIdx}-pt-${pIdx}`, kind: 'point', pauseAfter: 0.32, text: pt });
            });
            if (sec.fieldTrap) {
              blocks.push({ id: `sec-${sIdx}-trap-habit`, kind: 'trap-habit', pauseAfter: 0.35, text: `Common field trap: ${sec.fieldTrap.habit}` });
              blocks.push({ id: `sec-${sIdx}-trap-exam`, kind: 'trap-exam', pauseAfter: 0.5, text: `I S A exam answer: ${sec.fieldTrap.examAnswer}` });
            }
          });
          blocks.push({ id: 'tips-heading', kind: 'section-title', pauseAfter: 0.4, text: `High-yield exam takeaways for ${dom.shortName}.` });
          ch.examTips.forEach((tip, tIdx) => {
            blocks.push({ id: `tip-${tIdx}`, kind: 'tip', pauseAfter: 0.35, text: tip });
          });
          return { domainId: ch.domainId, number: dom.number, name: dom.name, blocks };
        });
        console.log(JSON.stringify(out));
        """,
    ]
    res = subprocess.run(cmd, cwd=PROJECT_ROOT, capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


def synthesize_block(pipe: KPipeline, text: str) -> tuple[np.ndarray, list[list]]:
    """Synthesize one text block and return (float32 audio array, compact token list [text, ws, startMs, endMs])."""
    spoken = clean_for_speech(text)
    audio_parts = []
    tokens_out = []
    cursor_sec = 0.0

    for res in pipe(spoken, voice=VOICE, speed=1.0, split_pattern=r"\n+"):
        if res.audio is None:
            continue
        arr = res.audio.detach().cpu().numpy().astype(np.float32)
        chunk_dur = len(arr) / SAMPLE_RATE

        if getattr(res, "tokens", None):
            last_end = cursor_sec
            for tok in res.tokens:
                t_text = tok.text or ""
                ws = tok.whitespace or ""
                if not t_text and not ws:
                    continue
                s = tok.start_ts
                e = tok.end_ts
                if s is None:
                    s = last_end - cursor_sec
                if e is None:
                    e = s + 0.04
                abs_s = round((cursor_sec + float(s)) * 1000)
                abs_e = round((cursor_sec + float(e)) * 1000)
                if abs_e < abs_s:
                    abs_e = abs_s + 20
                tokens_out.append([t_text, ws, abs_s, abs_e])
                last_end = cursor_sec + float(e)

        audio_parts.append(arr)
        cursor_sec += chunk_dur

    if not audio_parts:
        return np.zeros(int(SAMPLE_RATE * 0.1), dtype=np.float32), []
    return np.concatenate(audio_parts), tokens_out


def encode_mp3(audio: np.ndarray, out_mp3: Path) -> None:
    """Encode float32 24kHz mono PCM to crisp 48kbps MP3 using ffmpeg."""
    pcm16 = np.clip(audio, -1.0, 1.0)
    pcm16 = (pcm16 * 32767.0).astype(np.int16)
    with tempfile.NamedTemporaryFile(suffix=".raw", delete=False) as tmp:
        tmp_path = tmp.name
        tmp.write(pcm16.tobytes())
    try:
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-f",
                "s16le",
                "-ar",
                str(SAMPLE_RATE),
                "-ac",
                "1",
                "-i",
                tmp_path,
                "-codec:a",
                "libmp3lame",
                "-b:a",
                "48k",
                "-ac",
                "1",
                "-ar",
                "24000",
                str(out_mp3),
            ],
            check=True,
            capture_output=True,
        )
    finally:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)


def main() -> None:
    t0 = time.time()
    device = "cuda" if torch.cuda.is_available() else "cpu"
    print(f"Loading Kokoro-82M ({VOICE}) on {device}...")
    pipe = KPipeline(lang_code="a", repo_id="hexgrad/Kokoro-82M", device=device)

    chapters = extract_chapters()
    summary = []

    for ch in chapters:
        ch_t0 = time.time()
        dom_id = ch["domainId"]
        audio_chunks = []
        blocks_meta = []
        offset_ms = 0

        for blk in ch["blocks"]:
            arr, toks = synthesize_block(pipe, blk["text"])
            dur_ms = round((len(arr) / SAMPLE_RATE) * 1000)

            shifted = [[t, w, s + offset_ms, e + offset_ms] for (t, w, s, e) in toks]
            block_start = shifted[0][2] if shifted else offset_ms
            block_end = shifted[-1][3] if shifted else offset_ms + dur_ms

            blocks_meta.append(
                {
                    "id": blk["id"],
                    "kind": blk["kind"],
                    "startMs": block_start,
                    "endMs": block_end,
                    "tokens": shifted,
                }
            )

            audio_chunks.append(arr)
            pause_sec = float(blk.get("pauseAfter", 0.35))
            pause_samples = int(SAMPLE_RATE * pause_sec)
            audio_chunks.append(np.zeros(pause_samples, dtype=np.float32))
            offset_ms += dur_ms + round(pause_sec * 1000)

        full_audio = np.concatenate(audio_chunks)
        total_sec = round(len(full_audio) / SAMPLE_RATE, 2)

        mp3_path = AUDIO_DIR / f"{dom_id}.mp3"
        json_path = AUDIO_DIR / f"{dom_id}.json"

        encode_mp3(full_audio, mp3_path)
        manifest = {
            "domainId": dom_id,
            "voice": "Kokoro Neural (Heart)",
            "durationSec": total_sec,
            "blocks": blocks_meta,
        }
        json_path.write_text(json.dumps(manifest, separators=(",", ":")), encoding="utf-8")

        mp3_kb = round(mp3_path.stat().st_size / 1024, 1)
        json_kb = round(json_path.stat().st_size / 1024, 1)
        elapsed = round(time.time() - ch_t0, 1)
        print(
            f"  ✓ Domain {ch['number']:2d} ({dom_id}): {total_sec:5.1f}s audio | {mp3_kb:6.1f} KB mp3 | {json_kb:5.1f} KB json | gen {elapsed}s"
        )
        summary.append({"domainId": dom_id, "durationSec": total_sec, "mp3KB": mp3_kb})

    total_audio_min = round(sum(s["durationSec"] for s in summary) / 60, 1)
    total_mb = round(sum(s["mp3KB"] for s in summary) / 1024, 2)
    print(
        f"\nDONE in {round(time.time() - t0, 1)}s! Generated {total_audio_min} min of studio neural audio ({total_mb} MB total)."
    )


if __name__ == "__main__":
    main()
