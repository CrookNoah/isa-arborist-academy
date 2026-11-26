import React, { useState } from 'react'
import {
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Download,
  History,
  RotateCcw,
  Upload,
} from 'lucide-react'
import { CERTIFICATION_CHECKLIST, DOMAIN_MAP } from '../data/domains'
import { QUESTION_MAP } from '../data/questions'
import { useProgress } from '../store/useProgress'

export const CertTracker: React.FC = () => {
  const {
    progress,
    missedQuestionIds,
    toggleChecklistItem,
    setCeuHours,
    exportProgressJSON,
    importProgressJSON,
    resetProgress,
  } = useProgress()

  const [importMsg, setImportMsg] = useState<string | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  const handleExport = () => {
    const blob = new Blob([exportProgressJSON()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `arborcert-progress-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const ok = importProgressJSON(String(reader.result ?? ''))
      setImportMsg(ok ? 'Progress restored successfully!' : 'Invalid backup file.')
    }
    reader.readAsText(file)
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
            <ClipboardCheck className="w-7 h-7 text-emerald-700 dark:text-emerald-400" />
            Certification Tracker &amp; Analytics
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Track your mock exam history, missed questions, ISA application logistics, and 3-year CEU recertification.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900 text-xs font-bold cursor-pointer hover:border-emerald-500"
          >
            <Download className="w-3.5 h-3.5" />
            Backup JSON
          </button>
          <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900 text-xs font-bold cursor-pointer hover:border-emerald-500">
            <Upload className="w-3.5 h-3.5" />
            Restore
            <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
          </label>
          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          ) : (
            <button
              onClick={() => {
                resetProgress()
                setConfirmReset(false)
              }}
              className="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer"
            >
              Confirm Full Reset?
            </button>
          )}
        </div>
      </header>

      {importMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 text-xs font-semibold">
          {importMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Quiz & Mock Exam History */}
        <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold flex items-center gap-2">
              <History className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
              Quiz &amp; Exam Attempt Log
            </h2>
            <span className="text-xs font-mono-code text-slate-400">
              {progress.attempts.length} recorded
            </span>
          </div>

          {progress.attempts.length === 0 ? (
            <div className="p-8 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] text-center text-sm text-slate-500">
              No completed quizzes or mock exams yet. Complete a diagnostic or mock exam to track your score progression toward 76%+.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-emerald-900 text-slate-500">
                    <th className="py-2 text-left">Date</th>
                    <th className="py-2 text-left">Assessment</th>
                    <th className="py-2 text-right">Score</th>
                    <th className="py-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-emerald-900/40">
                  {progress.attempts.map((a) => (
                    <tr key={a.id}>
                      <td className="py-2.5 font-mono-code text-slate-500">
                        {new Date(a.date).toLocaleDateString()}
                      </td>
                      <td className="py-2.5 font-semibold capitalize">
                        {a.mode.replace('-', ' ')} ({a.totalQuestions} Qs)
                      </td>
                      <td className="py-2.5 text-right font-mono-code font-bold">
                        {a.scoredPercent}% ({a.correctCount}/{a.totalQuestions})
                      </td>
                      <td className="py-2.5 text-right">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            a.passed
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                              : 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200'
                          }`}
                        >
                          {a.passed ? 'PASS' : 'BELOW 76%'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Missed Question Review Vault */}
          <div className="pt-4 border-t border-slate-100 dark:border-emerald-900/50 space-y-3">
            <h3 className="font-display text-lg font-bold">
              Missed Question Vault ({missedQuestionIds.length})
            </h3>
            {missedQuestionIds.length === 0 ? (
              <p className="text-xs text-slate-500">
                Clean slate! Any question you miss in Practice Quizzes or Mock Exams will appear here for focused review.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {missedQuestionIds.map((id) => {
                  const q = QUESTION_MAP[id]
                  if (!q) return null
                  return (
                    <div
                      key={id}
                      className="p-3.5 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] border border-slate-200/80 dark:border-emerald-900/50 text-xs space-y-1"
                    >
                      <div className="font-bold text-emerald-800 dark:text-emerald-300">
                        {DOMAIN_MAP[q.domainId].shortName} • {q.topic}
                      </div>
                      <div className="font-semibold text-slate-900 dark:text-white">{q.stem}</div>
                      <div className="text-emerald-700 dark:text-emerald-400 font-semibold">
                        Answer: {q.options[q.correctIndex]}
                      </div>
                      <div className="text-slate-600 dark:text-slate-400">{q.explanation}</div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </section>

        {/* ISA Application, Pearson VUE & 30-CEU Checklist */}
        <section className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-6 shadow-sm space-y-4">
            <h2 className="font-display text-xl font-bold">
              ISA Application &amp; Exam-Day Checklist
            </h2>
            <div className="space-y-2.5">
              {CERTIFICATION_CHECKLIST.map((item) => {
                const done = progress.completedChecklistIds.includes(item.id)
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleChecklistItem(item.id)}
                    className={`p-3 rounded-xl border transition cursor-pointer flex items-start gap-3 ${
                      done
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                        : 'bg-[#F6F5F0] dark:bg-[#0D1612] border-slate-200/80 dark:border-emerald-900/50'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className={`text-xs font-bold ${done ? 'line-through opacity-70' : ''}`}>
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                        {item.detail}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Post-Pass 30 CEU Tracker */}
          <div className="rounded-2xl bg-[#143326] text-white p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-lg">
                3-Year Recertification CEU Tracker
              </span>
              <span className="font-mono-code font-bold text-amber-300 text-sm">
                {progress.ceuHoursLogged} / 30 CEUs
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-emerald-400 rounded-full transition-all"
                style={{ width: `${Math.min(100, (progress.ceuHoursLogged / 30) * 100)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-emerald-200/80">
              <span>Once certified, log CEUs earned across 3 years:</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setCeuHours(progress.ceuHoursLogged - 1)}
                  className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 font-bold cursor-pointer"
                >
                  −
                </button>
                <button
                  onClick={() => setCeuHours(progress.ceuHoursLogged + 1)}
                  className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 font-bold cursor-pointer"
                >
                  +1 CEU
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
