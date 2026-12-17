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
import { EXAM_FORM_B_QUESTIONS } from './examFormB'
import { MATH_DRILL_QUESTIONS } from './mathDrills'

export { EXAM_FORM_B_QUESTIONS, MATH_DRILL_QUESTIONS }

export const EXAM_FORM_A_QUESTIONS: Question[] = [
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
].map((q) => ({ ...q, form: 'A' as const }))

export const ALL_QUESTIONS: Question[] = [
  ...EXAM_FORM_A_QUESTIONS,
  ...EXAM_FORM_B_QUESTIONS,
  ...MATH_DRILL_QUESTIONS,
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
 * Randomly permutes a question's 4 answer choices and remaps correctIndex
 * so retaking any quiz or mock exam cannot rely on memorized letter positions.
 */
export function shuffleQuestionOptions(q: Question): Question {
  const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }))
  const permuted = shuffleArray(indexed)
  const newCorrect = permuted.findIndex((item) => item.isCorrect) as 0 | 1 | 2 | 3
  return {
    ...q,
    options: [
      permuted[0].text,
      permuted[1].text,
      permuted[2].text,
      permuted[3].text,
    ],
    correctIndex: newCorrect,
  }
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

  // Largest-remainder (Hamilton) allocation guarantees exact sum === totalCount
  // and exact 30/28/22/22/18/18/18/18/14/12 (200) and 15/14/11/11/9/9/9/9/7/6 (100) quotas.
  const rawQuotas = DOMAINS.map((d, idx) => {
    const exact = (d.weight / 100) * totalCount
    const available = byDomain.get(d.id)?.length ?? 0
    const base = Math.min(Math.floor(exact), available)
    return {
      idx,
      domainId: d.id,
      available,
      count: base,
      remainder: exact - Math.floor(exact),
    }
  })

  let remaining = totalCount - rawQuotas.reduce((acc, q) => acc + q.count, 0)
  const byRemainder = [...rawQuotas].sort((a, b) => b.remainder - a.remainder || a.idx - b.idx)
  for (const item of byRemainder) {
    if (remaining <= 0) break
    if (item.count < item.available) {
      item.count += 1
      remaining -= 1
    }
  }

  for (const { domainId, count } of rawQuotas) {
    const pool = byDomain.get(domainId) ?? []
    selected.push(...pool.slice(0, count))
  }

  return shuffleArray(selected).map(shuffleQuestionOptions)
}
