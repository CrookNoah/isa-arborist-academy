# AGENTS.md

## Project
ArborCert Studio (`isa-arborist-academy`) is an offline-first ISA Certified Arborist® exam preparation platform built with React 19, TypeScript, Vite 6, and Tailwind CSS v4, packaged both as a static PWA (GitHub Pages) and a self-contained native Kotlin Android `.apk` (`android/`, using `WebViewAssetLoader` + bundled Kokoro-82M neural read-along audio).

## Commands (safe to run without asking)
- install: `npm install`
- typecheck: `npx tsc --noEmit`
- build: `npm run build`
- android-apk (RAM-capped, offline cache): `systemd-run --user --scope -p MemoryMax=3G ./scripts/build_apk.sh`

## Ownership Boundaries
- `src/data/` -> `@curriculum-author` (10-domain study chapters, 400-question Form A + Form B bank, SM-2 flashcards, National + Upstate SC species/pest atlas, ISA glossary)
- `src/index.css`, `src/components/diagrams/`, `src/components/{Layout,Dashboard,PracticeQuiz,ExamSimulator,FieldLab,Flashcards,CertTracker,ReferenceManual}.tsx` -> `@ui-unslop` (Technical Field Manual design system, anatomical/mechanical SVGs, Reference Manual UI)
- `src/services/`, `src/components/AITutor.tsx` -> `@ai-tutor` (On-device BYOK Grok/Gemini + Local Tether Ollama/LM Studio AI Arborist Coach)
- `android/`, `scripts/build_apk.sh` -> `@android-apk` (Native Kotlin Android WebViewAssetLoader wrapper & offline APK build pipeline)
- `src/types.ts`, `src/App.tsx`, `src/components/{StudyGuide,ReadAlongText,NarratorBar}.tsx`, `scripts/generate_narration.py` -> `@coordinator` only (do not edit without explicit approval)

## Done Means
- `npx tsc --noEmit` and `npm run build` pass cleanly (or `./scripts/build_apk.sh` for `@android-apk`)
- Every claim in a completion report cites a repo-relative path + 1-based line number
- Post `@coordinator` and `@verifier` on the swarm board with changed files and last 10–15 lines of build/typecheck output

## Never
- Commit API keys, `.env*` secrets, or `.keystore` / `.jks` signing keys to git
- Boot an Android emulator, or run Gradle without `systemd-run --user --scope -p MemoryMax=3G`
- Use AI-slop UI tropes (`Sparkles` icons, `blur-3xl` glow blobs, `rounded-3xl` cards, purple/indigo/rainbow pastel badges)
- Rewrite files outside your assigned ownership track
- Invent metrics or numbers; write `"not measured"` if unmeasured
