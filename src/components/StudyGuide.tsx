import React, { useEffect, useState } from 'react'
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  NotebookPen,
  PlayCircle,
  ShieldCheck,
} from 'lucide-react'
import { DOMAINS, DOMAIN_MAP } from '../data/domains'
import { STUDY_CHAPTERS } from '../data/studyGuide'
import { useProgress } from '../store/useProgress'
import type { DomainId } from '../types'
import {
  CoditTrunkDiagram,
  PruningCutDiagram,
  TraqMatrixInteractive,
} from './diagrams/InteractiveDiagrams'

interface StudyGuideProps {
  initialDomainId?: DomainId
  onDrillDomain: (domainId: DomainId) => void
}

export const StudyGuide: React.FC<StudyGuideProps> = ({
  initialDomainId,
  onDrillDomain,
}) => {
  const [selectedDomain, setSelectedDomain] = useState<DomainId>(
    initialDomainId ?? 'safe-work-practices'
  )
  const { progress, domainMastery, toggleChapterComplete, saveDomainNote } =
    useProgress()

  useEffect(() => {
    if (initialDomainId) setSelectedDomain(initialDomainId)
  }, [initialDomainId])

  const domain = DOMAIN_MAP[selectedDomain]
  const chapter =
    STUDY_CHAPTERS.find((c) => c.domainId === selectedDomain) ?? STUDY_CHAPTERS[0]
  const isCompleted = progress.completedChapters.includes(selectedDomain)
  const mastery = domainMastery[selectedDomain]
  const note = progress.domainNotes[selectedDomain] ?? ''

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Domain Selector Rail */}
      <aside className="lg:col-span-4 xl:col-span-3 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-3 shadow-sm lg:sticky lg:top-6">
        <div className="px-2 py-2 flex items-center justify-between border-b border-slate-100 dark:border-emerald-900/50 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            All 10 ISA Domains
          </span>
          <span className="text-xs font-mono-code font-bold text-emerald-700 dark:text-emerald-400">
            {progress.completedChapters.length}/10
          </span>
        </div>
        <div className="space-y-1 max-h-[65vh] overflow-y-auto pr-1">
          {DOMAINS.map((d) => {
            const active = d.id === selectedDomain
            const done = progress.completedChapters.includes(d.id)
            const acc = domainMastery[d.id].accuracy
            return (
              <button
                key={d.id}
                onClick={() => setSelectedDomain(d.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-2.5 ${
                  active
                    ? 'bg-[#1B4332] text-white shadow-sm'
                    : 'hover:bg-emerald-50/70 dark:hover:bg-emerald-950/50 text-slate-800 dark:text-emerald-100'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: active ? '#6EE7B7' : d.color }}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold truncate">
                    {d.number}. {d.shortName}
                  </div>
                  <div
                    className={`text-[11px] font-mono-code ${
                      active ? 'text-emerald-200' : 'text-slate-400'
                    }`}
                  >
                    {d.weight}% • {acc !== null ? `${acc}% acc` : `${d.examQuestions} Qs`}
                  </div>
                </div>
                {done && (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-emerald-300' : 'text-emerald-600'
                    }`}
                  />
                )}
              </button>
            )
          })}
        </div>
      </aside>

      {/* Main Chapter Content */}
      <article className="lg:col-span-8 xl:col-span-9 space-y-6">
        {/* Chapter Header */}
        <header className="rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-code font-semibold bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              <BookOpen className="w-3.5 h-3.5" />
              {chapter.standardsBadge}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleChapterComplete(selectedDomain)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-[#0D1612] text-slate-700 dark:text-slate-200 hover:bg-emerald-100 border border-slate-200 dark:border-emerald-800'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isCompleted ? 'Domain Studied ✓' : 'Mark Domain Studied'}
              </button>
              <button
                onClick={() => onDrillDomain(selectedDomain)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#14231B] text-xs font-bold transition cursor-pointer shadow-sm"
              >
                <PlayCircle className="w-4 h-4" />
                Drill {domain.examQuestions} Qs
              </button>
            </div>
          </div>

          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              Domain {domain.number}: {domain.name}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              {chapter.overview}
            </p>
          </div>

          {mastery.accuracy !== null && (
            <div className="text-xs font-mono-code text-slate-500 dark:text-slate-400">
              Your current quiz accuracy in this domain:{' '}
              <strong
                className={
                  mastery.accuracy >= 76
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }
              >
                {mastery.accuracy}%
              </strong>{' '}
              ({mastery.correct}/{mastery.attempted} answers)
            </div>
          )}

          {/* High-Yield Key Numbers Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            {chapter.keyNumbers.map((kn, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] border border-slate-200/80 dark:border-emerald-900/50"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {kn.label}
                </div>
                <div className="font-mono-code text-lg font-bold text-[#1B4332] dark:text-emerald-300 mt-0.5">
                  {kn.value}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 leading-snug">
                  {kn.context}
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* Embedded Interactive Diagram where applicable */}
        {chapter.diagramType === 'codit' && <CoditTrunkDiagram />}
        {chapter.diagramType === 'pruning' && <PruningCutDiagram />}
        {chapter.diagramType === 'traq' && <TraqMatrixInteractive />}

        {/* Deep-Dive Sections */}
        {chapter.sections.map((sec, idx) => (
          <section
            key={idx}
            className="rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-6 shadow-sm space-y-4"
          >
            <div>
              <h2 className="font-display text-xl font-bold text-[#14231B] dark:text-white">
                {idx + 1}. {sec.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {sec.summary}
              </p>
            </div>

            <ul className="space-y-2.5">
              {sec.keyPoints.map((pt, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-sm leading-relaxed text-slate-800 dark:text-slate-200"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-1" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {sec.fieldTrap && (
              <div className="rounded-xl border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/90 dark:bg-amber-950/35 p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                  <AlertTriangle className="w-4 h-4" />
                  Field Habit vs. ISA Exam Answer
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                  <div className="p-2.5 rounded-lg bg-white/70 dark:bg-black/20 text-rose-950 dark:text-rose-200">
                    <span className="font-bold">Common Field Trap: </span>
                    {sec.fieldTrap.habit}
                  </div>
                  <div className="p-2.5 rounded-lg bg-emerald-900/10 dark:bg-emerald-900/30 text-emerald-950 dark:text-emerald-100">
                    <span className="font-bold">ISA Exam Answer: </span>
                    {sec.fieldTrap.examAnswer}
                  </div>
                </div>
              </div>
            )}
          </section>
        ))}

        {/* High-Yield Exam Tips */}
        <section className="rounded-2xl bg-[#143326] text-emerald-50 p-6 shadow-md space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-sm uppercase tracking-wider">
            <Lightbulb className="w-4 h-4" />
            High-Yield Exam Takeaways — {domain.shortName}
          </div>
          <ul className="space-y-2 text-sm text-emerald-100/90">
            {chapter.examTips.map((tip, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="text-amber-300 font-bold">→</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <button
              onClick={() => onDrillDomain(selectedDomain)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#14231B] font-bold text-sm transition cursor-pointer"
            >
              <PlayCircle className="w-4 h-4" />
              Test Yourself on {domain.name} Now
            </button>
          </div>
        </section>

        {/* Personal Domain Study Notes */}
        <section className="rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-5 shadow-sm space-y-2.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="domain-notes"
              className="flex items-center gap-2 text-sm font-bold text-[#14231B] dark:text-white"
            >
              <NotebookPen className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              Personal Study Notes ({domain.shortName})
            </label>
            <span className="text-[11px] text-slate-400">Auto-saved locally</span>
          </div>
          <textarea
            id="domain-notes"
            value={note}
            onChange={(e) => saveDomainNote(selectedDomain, e.target.value)}
            rows={4}
            placeholder="Jot down tricky terms, species examples from your local region, or formulas you want to review before exam day..."
            className="w-full rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] border border-slate-200 dark:border-emerald-900/60 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </section>
      </article>
    </div>
  )
}
