import React, { useEffect, useState } from 'react'
import {
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Download,
  ExternalLink,
  History,
  RotateCcw,
  Smartphone,
  Upload,
} from 'lucide-react'
import { CERTIFICATION_CHECKLIST, DOMAIN_MAP } from '../data/domains'
import { QUESTION_MAP } from '../data/questions'
import { useProgress } from '../store/useProgress'
import { isRunningInAndroidApk } from './Layout'

const APK_RELEASE_URL = 'https://github.com/CrookNoah/isa-arborist-academy/releases/latest'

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
  const [isNativeApk, setIsNativeApk] = useState(false)

  useEffect(() => {
    setIsNativeApk(isRunningInAndroidApk())
  }, [])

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
      setImportMsg(ok ? 'Study ledger restored from JSON backup.' : 'Invalid JSON backup file.')
    }
    reader.readAsText(file)
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
            CANDIDATE LOGISTICS, ATTEMPT LEDGER &amp; 3-YEAR RECERTIFICATION
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold flex items-center gap-2.5 mt-0.5">
            <ClipboardCheck className="w-7 h-7 text-[#163828] dark:text-[#86EFAC]" />
            Certification Tracker &amp; Attempt Log
          </h1>
          <p className="text-sm text-[#4A5950] dark:text-[#98ADA2] mt-1">
            Audit your Form A / Form B exam history, missed-question vault, Pearson VUE checklist, and 30-CEU cycle.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] text-xs font-bold cursor-pointer hover:border-[#163828]"
          >
            <Download className="w-3.5 h-3.5" />
            Export JSON
          </button>
          <label className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] text-xs font-bold cursor-pointer hover:border-[#163828]">
            <Upload className="w-3.5 h-3.5" />
            Restore JSON
            <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
          </label>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#991B1B]/10 text-[#991B1B] dark:text-[#FCA5A5] border border-[#991B1B]/30 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                resetProgress()
                setConfirmReset(false)
              }}
              className="min-h-[42px] px-3.5 py-2 rounded-lg bg-[#991B1B] text-white text-xs font-bold cursor-pointer"
            >
              Confirm Full Reset?
            </button>
          )}
        </div>
      </header>

      {importMsg && (
        <div
          role="status"
          className="p-3 rounded-lg bg-[#15803D]/15 border border-[#15803D]/40 text-xs font-bold"
        >
          {importMsg}
        </div>
      )}

      {/* Native Android APK Download Banner (auto-hidden inside appassets.androidplatform.net WebView) */}
      {!isNativeApk && (
        <section className="rounded-xl bg-[#163828] text-[#E6EFE9] border border-[#0F291D] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#0F291D] border border-[#2C5642] flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5 text-[#D97706]" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-lg font-bold text-white">
                  Download Native Android APK (Offline Field Edition)
                </h2>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono-code font-bold bg-[#B45309] text-white">
                  com.seasonedtree.arborcert
                </span>
              </div>
              <p className="text-xs text-[#C8DDD2] mt-1 max-w-2xl leading-relaxed">
                Install the signed native Android package to bundle all 400 Form A + Form B exam questions, Field Reference Manual, and Kokoro-82M neural read-along audio 100% offline—plus export/import your JSON progress backup between web and phone.
              </p>
            </div>
          </div>
          <a
            href={APK_RELEASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-bold transition"
          >
            <Download className="w-4 h-4" />
            <span>Download Android APK</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Quiz & Mock Exam History */}
        <section className="lg:col-span-7 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#D8D5CA] dark:border-[#1F3329]">
            <h2 className="font-display text-xl font-bold flex items-center gap-2">
              <History className="w-5 h-5 text-[#163828] dark:text-[#86EFAC]" />
              Assessment Attempt Ledger
            </h2>
            <span className="text-xs font-mono-code tabular-nums text-[#4A5950] dark:text-[#98ADA2]">
              {progress.attempts.length} logged
            </span>
          </div>

          {progress.attempts.length === 0 ? (
            <div
              role="status"
              className="p-8 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-center text-sm text-[#4A5950] dark:text-[#98ADA2]"
            >
              No completed assessments recorded yet. Run a 20-Q Diagnostic or Form A / Form B Simulated Exam to log baseline metrics.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#D8D5CA] dark:border-[#1F3329] text-[#4A5950] dark:text-[#98ADA2]">
                    <th className="py-2 text-left">Date</th>
                    <th className="py-2 text-left">Assessment &amp; Form</th>
                    <th className="py-2 text-right">Score</th>
                    <th className="py-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8D5CA]/70 dark:divide-[#1F3329]">
                  {progress.attempts.map((a) => (
                    <tr key={a.id}>
                      <td className="py-2.5 font-mono-code tabular-nums text-[#4A5950] dark:text-[#98ADA2]">
                        {new Date(a.date).toLocaleDateString()}
                      </td>
                      <td className="py-2.5 font-semibold">
                        <span className="capitalize">{a.mode.replace('-', ' ')}</span>{' '}
                        <span className="font-mono-code tabular-nums text-[#4A5950] dark:text-[#98ADA2]">
                          ({a.totalQuestions} Qs
                          {a.examForm ? ` · Form ${a.examForm.toUpperCase()}` : ''})
                        </span>
                      </td>
                      <td className="py-2.5 text-right font-mono-code tabular-nums font-bold">
                        {a.scoredPercent}% ({a.correctCount}/{a.totalQuestions})
                      </td>
                      <td className="py-2.5 text-right">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[11px] font-mono-code font-bold ${
                            a.passed
                              ? 'bg-[#15803D]/15 text-[#15803D] dark:text-[#86EFAC]'
                              : 'bg-[#991B1B]/15 text-[#991B1B] dark:text-[#FCA5A5]'
                          }`}
                        >
                          {a.passed ? 'PASS ≥76%' : 'BELOW 76%'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Missed Question Review Vault */}
          <div className="pt-4 border-t border-[#D8D5CA] dark:border-[#1F3329] space-y-3">
            <h3 className="font-display text-lg font-bold">
              Missed Question Vault (
              <span className="font-mono-code tabular-nums">{missedQuestionIds.length}</span>)
            </h3>
            {missedQuestionIds.length === 0 ? (
              <p className="text-xs text-[#4A5950] dark:text-[#98ADA2]">
                Zero unresolved items in vault. Any missed quiz or exam question is logged here until answered accurately.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {missedQuestionIds.map((id) => {
                  const q = QUESTION_MAP[id]
                  if (!q) return null
                  return (
                    <div
                      key={id}
                      className="p-3.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-xs space-y-1"
                    >
                      <div className="font-mono-code font-bold text-[#B45309] dark:text-[#FCD34D]">
                        {DOMAIN_MAP[q.domainId].shortName} · {q.topic}
                      </div>
                      <div className="font-semibold text-[#14231B] dark:text-[#E6EFE9]">
                        {q.stem}
                      </div>
                      <div className="text-[#15803D] dark:text-[#86EFAC] font-bold">
                        Correct: {q.options[q.correctIndex]}
                      </div>
                      <div className="text-[#4A5950] dark:text-[#98ADA2] leading-relaxed">
                        {q.explanation}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </section>

        {/* ISA Application, Pearson VUE & 30-CEU Checklist */}
        <section className="lg:col-span-5 space-y-5">
          <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-xl font-bold">
              ISA Application &amp; Exam-Day Checklist
            </h2>
            <div className="space-y-2">
              {CERTIFICATION_CHECKLIST.map((item) => {
                const done = progress.completedChecklistIds.includes(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={done}
                    onClick={() => toggleChecklistItem(item.id)}
                    className={`w-full text-left p-3 rounded-lg border transition cursor-pointer flex items-start gap-3 ${
                      done
                        ? 'bg-[#15803D]/10 border-[#15803D]/35'
                        : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#4A5950] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div
                        className={`text-xs font-bold ${
                          done ? 'line-through text-[#4A5950]' : ''
                        }`}
                      >
                        {item.title}
                      </div>
                      <div className="text-[11px] text-[#4A5950] dark:text-[#98ADA2] mt-0.5 leading-relaxed">
                        {item.detail}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Post-Pass 30 CEU Tracker */}
          <div className="rounded-xl bg-[#163828] text-[#E6EFE9] border border-[#0F291D] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-lg text-white">
                3-Year Recertification CEUs
              </span>
              <span className="font-mono-code tabular-nums font-bold text-[#FCD34D] text-sm">
                {progress.ceuHoursLogged} / 30 CEUs
              </span>
            </div>
            <div className="h-2 rounded-sm bg-black/35 overflow-hidden">
              <div
                className="h-full bg-[#22C55E] transition-all"
                style={{ width: `${Math.min(100, (progress.ceuHoursLogged / 30) * 100)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-[#C8DDD2]">
              <span>Log earned ISA continuing education units:</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCeuHours(Math.max(0, progress.ceuHoursLogged - 1))}
                  aria-label="Subtract 1 CEU"
                  className="min-w-[38px] min-h-[38px] px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-mono-code font-bold cursor-pointer"
                >
                  −1
                </button>
                <button
                  type="button"
                  onClick={() => setCeuHours(progress.ceuHoursLogged + 1)}
                  aria-label="Add 1 CEU"
                  className="min-h-[38px] px-3 py-1 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white font-mono-code font-bold cursor-pointer"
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
