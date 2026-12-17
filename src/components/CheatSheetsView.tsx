import React, { useState } from 'react'
import {
  AlertTriangle,
  Bot,
  Calculator,
  ChevronRight,
  ClipboardList,
  ShieldCheck,
} from 'lucide-react'
import { CHEAT_SHEETS } from '../data/cheatSheets'
import { DOMAIN_MAP } from '../data/domains'
import type { AITutorSeed, DomainId } from '../types'

interface CheatSheetsViewProps {
  onAskTutor?: (seed: AITutorSeed) => void
  onNavigateDomain?: (domainId: DomainId) => void
}

export const CheatSheetsView: React.FC<CheatSheetsViewProps> = ({
  onAskTutor,
  onNavigateDomain,
}) => {
  const [activeSheetId, setActiveSheetId] = useState<string>(CHEAT_SHEETS[0].id)

  const activeSheet =
    CHEAT_SHEETS.find((s) => s.id === activeSheetId) ?? CHEAT_SHEETS[0]
  const domainMeta = DOMAIN_MAP[activeSheet.domainId]

  return (
    <div className="space-y-5">
      {/* Quick-Jump Sheet Selector Strip */}
      <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D] flex items-center gap-1.5">
            <ClipboardList className="w-3.5 h-3.5" />
            INSTANT HIGH-YIELD EXAM CHEAT SHEETS ({CHEAT_SHEETS.length})
          </div>
          <span className="text-[11px] font-mono-code tabular-nums text-[#4A5950] dark:text-[#98ADA2]">
            VERIFIED ANSI A300-2023 &amp; Z133-2026
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Exam Cheat Sheets"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2"
        >
          {CHEAT_SHEETS.map((sheet) => {
            const isSelected = sheet.id === activeSheet.id
            return (
              <button
                key={sheet.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSheetId(sheet.id)}
                className={`min-h-[44px] px-3.5 py-2.5 rounded-lg text-left border transition cursor-pointer flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'bg-[#163828] text-white border-[#163828]'
                    : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329] text-[#14231B] dark:text-[#E6EFE9] hover:border-[#163828]'
                }`}
              >
                <div className="min-w-0">
                  <div
                    className={`text-[10px] font-mono-code font-bold tabular-nums ${
                      isSelected
                        ? 'text-[#FCD34D]'
                        : 'text-[#B45309] dark:text-[#FCD34D]'
                    }`}
                  >
                    {sheet.code}
                  </div>
                  <div className="text-xs font-bold truncate">
                    {sheet.shortTitle}
                  </div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 ${
                    isSelected ? 'text-[#FCD34D]' : 'text-[#4A5950] dark:text-[#98ADA2]'
                  }`}
                />
              </button>
            )
          })}
        </div>
      </div>

      {/* Active Cheat Sheet Card */}
      <article className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] overflow-hidden">
        {/* Forest Header */}
        <div className="p-5 bg-[#163828] text-white space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#FCD34D]">
                <span>{activeSheet.code}</span>
                <span>·</span>
                <span>{activeSheet.standardsBadge}</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold leading-snug">
                {activeSheet.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onNavigateDomain && domainMeta && (
                <button
                  type="button"
                  onClick={() => onNavigateDomain(activeSheet.domainId)}
                  className="min-h-[36px] px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono-code font-bold text-white cursor-pointer transition"
                >
                  D{domainMeta.number} · {domainMeta.shortName}
                </button>
              )}
              {onAskTutor && (
                <button
                  type="button"
                  onClick={() =>
                    onAskTutor({
                      title: `Cheat Sheet Drill: ${activeSheet.shortTitle}`,
                      domainId: activeSheet.domainId,
                      prompt: activeSheet.drillPrompt,
                    })
                  }
                  className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-bold cursor-pointer transition"
                >
                  <Bot className="w-3.5 h-3.5" />
                  Drill with AI Coach
                </button>
              )}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#E6EFE9]/90 leading-relaxed max-w-4xl">
            {activeSheet.summary}
          </p>

          {/* Key Hard-Number Metric Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
            {activeSheet.keyMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg bg-[#0F291D] border border-white/10 px-3 py-2"
              >
                <div className="text-[10px] font-mono-code uppercase tracking-wider text-[#98ADA2]">
                  {metric.label}
                </div>
                <div className="font-mono-code tabular-nums text-xs sm:text-sm font-bold text-[#FCD34D] mt-0.5">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sheet Body */}
        <div className="p-5 space-y-6">
          {/* Structured Reference Tables */}
          {activeSheet.tables.map((table) => (
            <section key={table.heading} className="space-y-2.5">
              <h3 className="text-xs font-mono-code font-bold uppercase tracking-wider text-[#163828] dark:text-[#86EFAC]">
                {table.heading}
              </h3>
              <div className="overflow-x-auto rounded-lg border border-[#D8D5CA] dark:border-[#1F3329]">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#F4F2EC] dark:bg-[#0C1310] text-left">
                      {table.columns.map((col) => (
                        <th
                          key={col}
                          className="p-2.5 border-b border-r last:border-r-0 border-[#D8D5CA] dark:border-[#1F3329] font-mono-code font-bold text-[11px] text-[#14231B] dark:text-[#E6EFE9] whitespace-nowrap"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="odd:bg-[#FFFFFF] even:bg-[#F4F2EC]/55 dark:odd:bg-[#121D17] dark:even:bg-[#0C1310]/60"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`p-2.5 border-b last:border-b-0 border-r last:border-r-0 border-[#D8D5CA] dark:border-[#1F3329] align-top leading-relaxed ${
                              cIdx === 0
                                ? 'font-mono-code font-bold text-[#163828] dark:text-[#86EFAC] whitespace-nowrap'
                                : 'text-[#14231B] dark:text-[#E6EFE9]'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}

          {/* Formulas & Worked Examples (when present) */}
          {activeSheet.formulas && activeSheet.formulas.length > 0 && (
            <section className="space-y-2.5">
              <h3 className="text-xs font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D] flex items-center gap-1.5">
                <Calculator className="w-3.5 h-3.5" />
                Exam Formulas &amp; Worked Examples
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {activeSheet.formulas.map((f) => (
                  <div
                    key={f.label}
                    className="rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] p-3.5 space-y-2"
                  >
                    <div className="text-xs font-bold text-[#14231B] dark:text-[#E6EFE9]">
                      {f.label}
                    </div>
                    <div className="rounded-md bg-[#163828] text-[#FCD34D] px-3 py-2 font-mono-code tabular-nums text-xs font-bold leading-relaxed">
                      {f.equation}
                    </div>
                    <p className="text-xs text-[#4A5950] dark:text-[#98ADA2] leading-relaxed">
                      <span className="font-mono-code font-bold text-[#163828] dark:text-[#86EFAC] mr-1">
                        WORKED:
                      </span>
                      {f.workedExample}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Common Field Traps vs. Official ISA Exam Rules */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-mono-code font-bold uppercase tracking-wider text-[#9F1239] dark:text-[#FDA4AF] flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              Common Field Traps vs. Official ISA Exam Rules
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeSheet.examTraps.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-[#D8D5CA] dark:border-[#1F3329] bg-[#F4F2EC] dark:bg-[#0C1310] p-3.5 space-y-2.5 text-xs leading-relaxed"
                >
                  <div>
                    <div className="font-mono-code font-bold uppercase text-[10px] text-[#9F1239] dark:text-[#FDA4AF]">
                      COMMON FIELD TRAP
                    </div>
                    <p className="text-[#14231B] dark:text-[#E6EFE9] mt-0.5">
                      {item.trap}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#D8D5CA] dark:border-[#1F3329]">
                    <div className="font-mono-code font-bold uppercase text-[10px] text-[#163828] dark:text-[#86EFAC] flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      OFFICIAL ISA EXAM RULE
                    </div>
                    <p className="text-[#14231B] dark:text-[#E6EFE9] font-medium mt-0.5">
                      {item.rule}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </article>
    </div>
  )
}
