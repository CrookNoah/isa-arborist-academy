import { DOMAINS } from '../domains'
import type { DomainId, ExamForm, Question } from '../../types'
import { SAFE_WORK_PRACTICES_QUESTIONS } from './safeWorkPractices'
import { PRUNING_QUESTIONS } from './pruning'
import { TREE_BIOLOGY_QUESTIONS } from './treeBiology'
import { TREE_RISK_QUESTIONS } from './treeRisk'
import { TREE_ID_SELECTION_QUESTIONS } from './treeIdSelection'
import { INSTALLATION_QUESTIONS } from './installation'
import { DIAGNOSIS_TREATMENT_QUESTIONS } from './diagnosisTreatment'
import { TREES_CONSTRUCTION_QUESTIONS } from './treesConstruction'
import { SOIL_MANAGEMENT_QUESTIONS } from './soilManagement'
import { URBAN_FORESTRY_QUESTIONS } from './urbanForestry'

export const ALL_QUESTIONS: Question[] = [
  ...SAFE_WORK_PRACTICES_QUESTIONS,
  ...PRUNING_QUESTIONS,
  ...TREE_BIOLOGY_QUESTIONS,
  ...TREE_RISK_QUESTIONS,
  ...TREE_ID_SELECTION_QUESTIONS,
  ...INSTALLATION_QUESTIONS,
  ...DIAGNOSIS_TREATMENT_QUESTIONS,
  ...TREES_CONSTRUCTION_QUESTIONS,
  ...SOIL_MANAGEMENT_QUESTIONS,
  ...URBAN_FORESTRY_QUESTIONS,
]

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
)

export const QUESTION_DOMAIN_MAP: Record<string, DomainId> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q.domainId])
)

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/**
 * Generates an exam strictly matching the official ISA Certified Arborist domain weights.
 * For 200 questions: exact 30/28/22/22/18/18/18/18/14/12 split.
 * For 100 questions: exact 15/14/11/11/9/9/9/9/7/6 split.
 */
export function buildProportionalExam(
  totalCount: 20 | 50 | 100 | 200,
  form: ExamForm = 'mixed'
): Question[] {
  const selected: Question[] = []
  const byDomain = new Map<DomainId, Question[]>()
  const poolSource =
    form === 'mixed'
      ? ALL_QUESTIONS
      : ALL_QUESTIONS.filter((q) => (q.form ?? 'A') === form)
  const effectiveSource = poolSource.length >= totalCount ? poolSource : ALL_QUESTIONS

  for (const d of DOMAINS) {
    byDomain.set(
      d.id,
      shuffleArray(effectiveSource.filter((q) => q.domainId === d.id))
    )
  }

  let remaining = totalCount
  const quotas: { domainId: DomainId; count: number }[] = DOMAINS.map((d, idx) => {
    if (idx === DOMAINS.length - 1) {
      return { domainId: d.id, count: Math.max(1, remaining) }
    }
    const target = Math.round((d.weight / 100) * totalCount)
    const count = Math.min(target, byDomain.get(d.id)?.length ?? 0, remaining)
    remaining -= count
    return { domainId: d.id, count }
  })

  for (const { domainId, count } of quotas) {
    const pool = byDomain.get(domainId) ?? []
    selected.push(...pool.slice(0, count))
  }

  return shuffleArray(selected)
}
