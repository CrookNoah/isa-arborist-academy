import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Compass,
  Cpu,
  Eye,
  EyeOff,
  HardHat,
  KeyRound,
  Loader2,
  MessageSquare,
  RefreshCw,
  RotateCcw,
  Send,
  Server,
  Settings2,
  ShieldAlert,
  ShieldCheck,
  Square,
  Target,
  Trash2,
  WifiOff,
  Wrench,
} from 'lucide-react'
import { DOMAINS, DOMAIN_MAP, ISA_PASSING_SCORE } from '../data/domains'
import { QUESTION_MAP } from '../data/questions'
import {
  clearAIConfigKey,
  hasSavedAIConfig,
  isAIConfigured,
  loadAIConfig,
  PROVIDER_PRESETS,
  saveAIConfig,
  sendArboristChat,
  testAIConnection,
  type ChatMessage,
} from '../services/aiClient'
import { useProgress } from '../store/useProgress'
import type { AIConfig, AIProviderType, AITutorSeed, DomainId } from '../types'

export interface AITutorProps {
  seed?: AITutorSeed | null
  onClearSeed?: () => void
  onNavigateDomain?: (domainId: DomainId) => void
}

type StudyModeId = 'field-trap' | 'scenario-drill' | 'socratic-quiz' | 'formula-coach'

interface OfflineFieldTrapCard {
  id: string
  domainId: DomainId
  title: string
  standard: string
  crewHabit: string
  examRule: string
}

const CORE_OFFLINE_FIELD_TRAPS: OfflineFieldTrapCard[] = [
  {
    id: 'trap-pruning-collar',
    domainId: 'pruning',
    title: 'Flush Cuts & Wound Paint vs. Branch Collar & CODIT',
    standard: 'ANSI A300 Clause 5 (2023) • Study Guide Ch. 1 & 8',
    crewHabit:
      'Cutting flush against the main trunk for a "smooth look" and coating large cuts with black pruning tar or paint to "seal out rot."',
    examRule:
      'Cut just outside the branch bark ridge and swollen branch collar so trunk tissue and Wall 4 barrier formation remain intact. Wound dressings do not stop decay and can trap moisture.',
  },
  {
    id: 'trap-rigging-block',
    domainId: 'safe-work-practices',
    title: 'Overhead Rigging Block 2x Anchor Reaction Force',
    standard: 'ANSI Z133 • Study Guide Ch. 15',
    crewHabit:
      'Sizing the upper rigging sling and tie-in anchor solely for the 400 lb wood chunk being lowered into a ground friction device.',
    examRule:
      'A 180-degree redirect through an overhead arborist block places BOTH the 400 lb load vector AND ~400 lb holding-line tension on the block anchor (~800 lb total reaction force = 2 x Load, before dynamic shock).',
  },
  {
    id: 'trap-electrical-mad',
    domainId: 'safe-work-practices',
    title: 'Electrical MAD: General Arborist vs. Line-Clearance Qualified',
    standard: 'ANSI Z133 Section 4 • OSHA 1910.269',
    crewHabit:
      'Assuming an experienced residential climber can trim 4–5 feet from primary distribution wires if the branches look dry.',
    examRule:
      'Wood conducts electricity! Any arborist NOT specifically trained and certified as a Qualified Line-Clearance Arborist must maintain >= 10 ft Minimum Approach Distance (up to 50 kV, +4 in per 10 kV over 50 kV) for body, tools, ropes, and branches.',
  },
  {
    id: 'trap-nutrient-mobility',
    domainId: 'soil-management',
    title: 'Alkaline Iron Chlorosis vs. Nitrogen Deficiency Leaf Position',
    standard: 'ANSI A300 Clause 6 • Study Guide Ch. 3 & 5',
    crewHabit:
      'Dumping high-nitrogen quick-release turf fertilizer on a Pin Oak or Willow Oak showing yellow new leaves with green veins near a concrete driveway.',
    examRule:
      'Immobile micronutrients (Fe, Mn) lock up in alkaline soil (pH > 7.2) and show interveinal chlorosis on YOUNGER upper leaves first. Mobile nutrients (N, P, K, Mg) show deficiency on OLDER lower leaves first.',
  },
  {
    id: 'trap-planting-clay',
    domainId: 'installation-establishment',
    title: 'Deep Planting, Mulch Volcanoes & Amended Clay "Bathtubs"',
    standard: 'ANSI A300 Clause 10 • Study Guide Ch. 7',
    crewHabit:
      'Leaving burlap/wire over the root flare, digging a deep narrow hole in Upstate SC red clay filled 50/50 with peat moss, and piling 8 inches of mulch against the trunk.',
    examRule:
      'Excavate a wide saucer (2–3x root ball width), set the structural root flare at or slightly above grade in native soil (avoiding a perched water "bathtub"), and apply 2–4 inches of mulch pulled completely off the trunk bark.',
  },
]

const DOMAIN_PRESCRIPTIONS: Record<DomainId, string> = {
  'safe-work-practices':
    'Drill 10-ft unqualified MAD (+4"/10 kV > 50 kV), 5,400 lb rope / 5,000 lb auto-locking carabiner MBS, WLL = MBS / Design Factor, and 2x block anchor reaction forces.',
  pruning:
    'Review branch bark ridge & collar cut angles, 3-cut jump-cut kerf spacing, reduction cuts back to laterals >= 1/3 parent diameter, and why lion’s-tailing/topping violate ANSI A300 Clause 5.',
  'tree-biology':
    'Lock down CODIT Walls 1 (weakest, vertical xylem) through 4 (strongest, post-wound barrier zone), xylem vs. phloem transport, auxin/cytokinin balance, and tension vs. compression reaction wood.',
  'tree-risk':
    'Practice TRAQ Matrix 1 -> Matrix 2 evaluations, ANSI A300 Clause 7 cabling at 2/3 distance above weak unions, through-bolts vs. lags, and Clause 8 lightning ground rods (8 ft deep, >= 10 ft out).',
  'tree-id-selection':
    'Memorize opposite-branching MADCapHorse taxa, binomial nomenclature formatting, simple vs. pinnately/palmately compound leaf anatomy, and urban site/pH tolerance matching.',
  'installation-establishment':
    'Verify root flare depth at/slightly above grade, wire basket/burlap upper third removal, 2–4" mulch donut off bark, and flexible low guying removed within 1 growing season.',
  'diagnosis-treatment':
    'Separate true biotic SIGNS (conks, frass, D-shaped EAB holes, SPB S-galleries) from tree SYMPTOMS (chlorosis, flagging, dieback) and apply PHC/IPM action thresholds.',
  'trees-construction':
    'Calculate TPZ radius (1.0–1.5 ft per inch DBH), prioritize radial trench tunneling under the root plate over open trenching, and recognize fill-soil root suffocation.',
  'soil-management':
    'Master gravitational -> field capacity -> capillary -> permanent wilting point moisture states, CEC in clay vs. sand, mobile vs. immobile leaf deficiency positions, and N-P-K lbs product math.',
  'urban-forestry':
    'Review municipal tree inventory metrics, species diversity caps (10-20-30 rule), CTLA Replacement Cost vs. Trunk Formula Technique factors, and urban stormwater/canopy benefits.',
}

const FORMULA_DRILL_TOPICS = [
  {
    id: 'npk',
    label: 'N-P-K Product & WIN Math',
    prompt:
      'Coach me step-by-step through ISA exam N-P-K fertilizer math (calculating total bulk pounds of fertilizer needed per 1,000 sq ft from a bag analysis like 24-4-8 or 10-6-4, plus slow-release Water Insoluble Nitrogen WIN % calculation), then give me 1 realistic exam practice problem to solve.',
  },
  {
    id: 'rigging',
    label: 'Rigging WLL & Block Forces',
    prompt:
      'Walk me step-by-step through arborist rigging math for the ISA exam: Working Load Limit (WLL = MBS / Design Factor), overhead rigging block 180-degree redirect 2x anchor force vs. angled redirects, and sheave bend ratio (>= 4:1). Then pitch me 1 job-site rigging calculation to solve.',
  },
  {
    id: 'tpz',
    label: 'TPZ / CRZ Construction Radius',
    prompt:
      'Teach me the ISA exam Tree Protection Zone (TPZ) and Critical Root Zone (CRZ) math step-by-step (inches of DBH x 1.0 to 1.5 ft/inch multiplier based on species tolerance and tree age), contrast trenching vs. directional boring/tunneling, and give me 1 construction scenario calculation to solve.',
  },
  {
    id: 'traq',
    label: 'TRAQ Matrix 1 -> Matrix 2',
    prompt:
      'Walk me cleanly through the two-step ISA TRAQ Risk Matrix process (ANSI A300 Clause 13): Matrix 1 (Likelihood of Failure x Likelihood of Impacting Target = Likelihood) feeding into Matrix 2 (Likelihood x Consequences of Failure = Risk Rating), highlight common exam traps (like high defect with zero target occupancy), and test me on 1 tree scenario.',
  },
]

const SCENARIO_ROTATION = [
  'an Upstate South Carolina residential job involving a mature 32-inch DBH White Oak or Willow Oak with basal decay conks overhanging a driveway and three-phase primary distribution lines nearby',
  'a crane-less backyard rigging & removal call on a storm-damaged Loblolly Pine with a co-dominant included-bark union where the climber must choose tie-in anchor, block redirect placement, and WLL margin',
  'a Plant Health Care diagnosis call in Greenville/Spartanburg SC comparing a declining Loblolly Pine stand (Southern Pine Beetle vs. Ips engraver signs) and an adjacent chlorotic Pin Oak along a new concrete sidewalk',
  'a municipal construction protection consult where an excavator wants to trench a utility line 6 feet from the trunk of a healthy 24-inch DBH heritage oak in compacted red clay soil',
]

function renderInlineFormatting(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return tokens.map((tok, idx) => {
    if (tok.startsWith('**') && tok.endsWith('**') && tok.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#14231B] dark:text-[#F0F6F2]">
          {tok.slice(2, -2)}
        </strong>
      )
    }
    if (tok.startsWith('`') && tok.endsWith('`') && tok.length > 2) {
      return (
        <code
          key={idx}
          className="font-mono-code rounded bg-[#EAE7DD] px-1.5 py-0.5 text-[0.84em] text-[#163828] dark:bg-[#1F3329] dark:text-[#D5E8DC]"
        >
          {tok.slice(1, -1)}
        </code>
      )
    }
    return <React.Fragment key={idx}>{tok}</React.Fragment>
  })
}

const FormattedCoachMessage: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.split('\n')
  return (
    <div className="space-y-2 text-[14.5px] leading-relaxed">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim()
        if (!line) {
          return <div key={idx} className="h-1" />
        }

        const upper = line.replace(/^\*\*|\*\*$/g, '').toUpperCase()
        if (upper.startsWith('COMMON FIELD TRAP:') || upper.startsWith('FIELD HABIT:')) {
          const body = line.replace(/^\*?\*?(COMMON FIELD TRAP|FIELD HABIT):\*?\*?\s*/i, '')
          return (
            <div
              key={idx}
              className="rounded-lg border border-[#D97706]/40 bg-[#FEF3C7]/75 px-3 py-2.5 text-[#78350F] dark:border-[#B45309]/60 dark:bg-[#2B1D0E] dark:text-[#FDE68A]"
            >
              <div className="font-mono-code mb-0.5 text-[11px] font-bold tracking-wider uppercase">
                Common Field Trap (Crew Shortcut)
              </div>
              <div className="text-[13.5px] leading-snug">{renderInlineFormatting(body)}</div>
            </div>
          )
        }

        if (
          upper.startsWith('OFFICIAL ISA EXAM RULE:') ||
          upper.startsWith('OFFICIAL ISA EXAM ANSWER:') ||
          upper.startsWith('ISA EXAM RULE:')
        ) {
          const body = line.replace(
            /^\*?\*?(OFFICIAL ISA EXAM RULE|OFFICIAL ISA EXAM ANSWER|ISA EXAM RULE):\*?\*?\s*/i,
            ''
          )
          return (
            <div
              key={idx}
              className="rounded-lg border border-[#163828]/35 bg-[#E9F2EC] px-3 py-2.5 text-[#142E21] dark:border-[#2D6A4F]/60 dark:bg-[#14281E] dark:text-[#D1FAE5]"
            >
              <div className="font-mono-code mb-0.5 text-[11px] font-bold tracking-wider uppercase">
                Official ISA Exam &amp; ANSI Rule
              </div>
              <div className="text-[13.5px] leading-snug">{renderInlineFormatting(body)}</div>
            </div>
          )
        }

        if (/^#{1,3}\s+/.test(line)) {
          const headingText = line.replace(/^#{1,3}\s+/, '')
          return (
            <h4
              key={idx}
              className="pt-1 text-[15px] font-bold tracking-tight text-[#163828] dark:text-[#CBE3D4]"
            >
              {renderInlineFormatting(headingText)}
            </h4>
          )
        }

        if (/^[-*•]\s+/.test(line)) {
          const bulletBody = line.replace(/^[-*•]\s+/, '')
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45309]" />
              <div>{renderInlineFormatting(bulletBody)}</div>
            </div>
          )
        }

        const numberedMatch = line.match(/^(\d+)\.\s+(.*)$/)
        if (numberedMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-0.5">
              <span className="font-mono-code mt-0.5 shrink-0 text-xs font-bold text-[#163828] dark:text-[#84B89A]">
                {numberedMatch[1]}.
              </span>
              <div>{renderInlineFormatting(numberedMatch[2])}</div>
            </div>
          )
        }

        return <p key={idx}>{renderInlineFormatting(line)}</p>
      })}
    </div>
  )
}

export const AITutor: React.FC<AITutorProps> = ({
  seed,
  onClearSeed,
  onNavigateDomain,
}) => {
  const {
    progress,
    readinessScore,
    isExamReady,
    domainMastery,
    weakestDomains,
    missedQuestionIds,
  } = useProgress()

  const [config, setConfig] = useState<AIConfig>(() => loadAIConfig())
  const [localActivated, setLocalActivated] = useState<boolean>(() => hasSavedAIConfig())

  // Per-provider draft memory so switching provider tabs doesn't wipe custom URLs/keys
  const [providerDrafts, setProviderDrafts] = useState<
    Record<AIProviderType, { apiKey: string; baseUrl: string; model: string }>
  >(() => {
    const initial = loadAIConfig()
    return {
      grok: {
        apiKey: initial.provider === 'grok' ? initial.apiKey : '',
        baseUrl:
          initial.provider === 'grok'
            ? initial.baseUrl
            : PROVIDER_PRESETS.grok.defaultBaseUrl,
        model:
          initial.provider === 'grok'
            ? initial.model
            : PROVIDER_PRESETS.grok.defaultModel,
      },
      gemini: {
        apiKey: initial.provider === 'gemini' ? initial.apiKey : '',
        baseUrl:
          initial.provider === 'gemini'
            ? initial.baseUrl
            : PROVIDER_PRESETS.gemini.defaultBaseUrl,
        model:
          initial.provider === 'gemini'
            ? initial.model
            : PROVIDER_PRESETS.gemini.defaultModel,
      },
      'local-openai': {
        apiKey: initial.provider === 'local-openai' ? initial.apiKey : '',
        baseUrl:
          initial.provider === 'local-openai'
            ? initial.baseUrl
            : PROVIDER_PRESETS['local-openai'].defaultBaseUrl,
        model:
          initial.provider === 'local-openai'
            ? initial.model
            : PROVIDER_PRESETS['local-openai'].defaultModel,
      },
    }
  })

  const configured = useMemo(
    () => isAIConfigured(config, localActivated),
    [config, localActivated]
  )

  const [drawerOpen, setDrawerOpen] = useState<boolean>(false)
  const [showOfflineAdvisor, setShowOfflineAdvisor] = useState<boolean>(false)
  const [showKeyPlain, setShowKeyPlain] = useState<boolean>(false)
  const [saveNotice, setSaveNotice] = useState<string | null>(null)
  const [testStatus, setTestStatus] = useState<{
    state: 'idle' | 'testing' | 'ok' | 'error'
    message: string
    latencyMs?: number
  }>({ state: 'idle', message: '' })

  const [activeMode, setActiveMode] = useState<StudyModeId | null>(null)
  const [modeSystemPrompt, setModeSystemPrompt] = useState<string>('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState<string>('')
  const [sending, setSending] = useState<boolean>(false)
  const [chatError, setChatError] = useState<string | null>(null)

  const missedCursorRef = useRef<number>(0)
  const scenarioCursorRef = useRef<number>(0)
  const abortControllerRef = useRef<AbortController | null>(null)
  const lastHandledSeedRef = useRef<string | null>(null)
  const threadBottomRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort()
    }
  }, [])

  useEffect(() => {
    if (messages.length > 0 || sending) {
      threadBottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [messages.length, sending])

  const updateConfigField = (patch: Partial<AIConfig>) => {
    setConfig((prev) => {
      const next = { ...prev, ...patch }
      setProviderDrafts((drafts) => ({
        ...drafts,
        [next.provider]: {
          apiKey: next.apiKey,
          baseUrl: next.baseUrl,
          model: next.model,
        },
      }))
      return next
    })
    setSaveNotice(null)
  }

  const handleSelectProvider = (nextProvider: AIProviderType) => {
    const draft = providerDrafts[nextProvider]
    const nextConfig: AIConfig = {
      provider: nextProvider,
      apiKey: draft.apiKey,
      baseUrl: draft.baseUrl || PROVIDER_PRESETS[nextProvider].defaultBaseUrl,
      model: draft.model || PROVIDER_PRESETS[nextProvider].defaultModel,
    }
    setConfig(nextConfig)
    setTestStatus({ state: 'idle', message: '' })
    setSaveNotice(null)
  }

  const handleSaveConfig = () => {
    const saved = saveAIConfig(config)
    setConfig(saved)
    if (saved.provider === 'local-openai') {
      setLocalActivated(true)
    }
    setSaveNotice(
      saved.provider === 'local-openai'
        ? `Local Tether endpoint saved (${saved.model}).`
        : `${PROVIDER_PRESETS[saved.provider].label} key saved locally on this device.`
    )
    setChatError(null)
  }

  const handleClearKey = () => {
    const cleared = clearAIConfigKey(config)
    setConfig(cleared)
    setLocalActivated(false)
    setProviderDrafts((drafts) => ({
      ...drafts,
      [cleared.provider]: {
        ...drafts[cleared.provider],
        apiKey: '',
      },
    }))
    setTestStatus({ state: 'idle', message: '' })
    setSaveNotice('Cleared API key and active endpoint from local device storage.')
  }

  const handleTestConnection = async () => {
    const saved = saveAIConfig(config)
    setConfig(saved)
    if (saved.provider === 'local-openai') {
      setLocalActivated(true)
    }
    setTestStatus({ state: 'testing', message: 'Testing AI endpoint...' })
    try {
      const result = await testAIConnection(saved)
      setTestStatus({
        state: 'ok',
        latencyMs: result.latencyMs,
        message: result.preview,
      })
      setChatError(null)
    } catch (err) {
      setTestStatus({
        state: 'error',
        message: err instanceof Error ? err.message : String(err),
      })
    }
  }

  const runChatTurn = useCallback(
    async (
      userPrompt: string,
      options?: {
        resetThread?: boolean
        customModeSystem?: string
        modeTag?: StudyModeId | null
      }
    ) => {
      const cleanPrompt = userPrompt.trim()
      if (!cleanPrompt) return

      if (!isAIConfigured(config, localActivated)) {
        setInput(cleanPrompt)
        setDrawerOpen(true)
        setChatError(
          'Configure xAI Grok, Google Gemini, or Local RTX 5070 Ti Tether in the setup drawer above to run live AI coaching — or use the Offline Readiness & Study Prescription below.'
        )
        return
      }

      abortControllerRef.current?.abort()
      const controller = new AbortController()
      abortControllerRef.current = controller

      const nextSystem =
        options?.customModeSystem !== undefined
          ? options.customModeSystem
          : modeSystemPrompt

      if (options?.customModeSystem !== undefined) {
        setModeSystemPrompt(options.customModeSystem)
      }
      if (options?.modeTag !== undefined) {
        setActiveMode(options.modeTag)
      }

      const userMessage: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        content: cleanPrompt,
        createdAt: Date.now(),
      }

      const priorHistory = options?.resetThread ? [] : messages
      const visibleThread = [...priorHistory, userMessage]
      setMessages(visibleThread)
      setInput('')
      setChatError(null)
      setSending(true)

      try {
        const apiPayload: ChatMessage[] = nextSystem
          ? [{ role: 'system', content: nextSystem }, ...visibleThread]
          : visibleThread
        const replyText = await sendArboristChat(apiPayload, config, controller.signal)
        const assistantMessage: ChatMessage = {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: replyText,
          createdAt: Date.now(),
        }
        setMessages((cur) => [...cur, assistantMessage])
      } catch (err) {
        if (
          (err instanceof DOMException && err.name === 'AbortError') ||
          (err instanceof Error && err.name === 'AbortError')
        ) {
          return
        }
        setChatError(err instanceof Error ? err.message : String(err))
      } finally {
        if (abortControllerRef.current === controller) {
          setSending(false)
        }
      }
    },
    [config, localActivated, messages, modeSystemPrompt]
  )

  const handleStopRequest = () => {
    abortControllerRef.current?.abort()
    setSending(false)
  }

  // Auto-run or pre-fill seed when navigated from a missed quiz/exam question
  useEffect(() => {
    if (!seed) {
      lastHandledSeedRef.current = null
      return
    }
    const seedKey = `${seed.title}::${seed.prompt}`
    if (lastHandledSeedRef.current === seedKey) return
    lastHandledSeedRef.current = seedKey

    const domainLabel = seed.domainId
      ? DOMAIN_MAP[seed.domainId]?.name ?? seed.domainId
      : 'ISA Certified Arborist Exam'

    const seedSystem = `Mode: Missed Quiz Question Diagnostic (${domainLabel}). Break down in plain field English: (1) Why the correct answer wins under ANSI A300-2023 / ANSI Z133 / 4th Ed. Study Guide, (2) Why the tempting distractor fails, using COMMON FIELD TRAP: and OFFICIAL ISA EXAM RULE:, and (3) One 10-second memory rule for exam day.`

    if (isAIConfigured(config, localActivated)) {
      void runChatTurn(seed.prompt, {
        resetThread: true,
        customModeSystem: seedSystem,
        modeTag: 'field-trap',
      })
    } else {
      setActiveMode('field-trap')
      setModeSystemPrompt(seedSystem)
      setInput(seed.prompt)
    }
  }, [seed, config, localActivated, runChatTurn])

  // Offline Readiness & ROI Math derived directly from useProgress()
  const totalQuestionsAttempted = useMemo(() => {
    return Object.values(progress.questionStats).reduce((acc, s) => acc + s.attempts, 0)
  }, [progress.questionStats])

  const daysUntilExam = useMemo(() => {
    if (!progress.examDate) return null
    const target = new Date(`${progress.examDate}T00:00:00`).getTime()
    const now = new Date()
    const todayMidnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    ).getTime()
    return Math.max(0, Math.round((target - todayMidnight) / 86_400_000))
  }, [progress.examDate])

  const topRoiDomains = useMemo(() => {
    return weakestDomains.slice(0, 4).map((domId) => {
      const meta = DOMAIN_MAP[domId]
      const mastery = domainMastery[domId]
      const currentPct =
        mastery.accuracy !== null
          ? mastery.accuracy
          : mastery.chapterDone
          ? 20
          : 0
      const recoverablePoints = Number(
        (((100 - mastery.readinessContribution * (100 / meta.weight)) * meta.weight) / 100).toFixed(
          1
        )
      )
      return {
        meta,
        mastery,
        currentPct,
        recoverablePoints: Math.max(0, recoverablePoints),
        prescription: DOMAIN_PRESCRIPTIONS[domId],
      }
    })
  }, [weakestDomains, domainMastery])

  const personalMissedItems = useMemo(() => {
    return missedQuestionIds
      .map((id) => QUESTION_MAP[id])
      .filter((q): q is NonNullable<typeof q> => Boolean(q))
      .slice(0, 4)
  }, [missedQuestionIds])

  // 4 One-Tap Arborist Study Mode Launchers
  const launchStudyMode = (mode: StudyModeId) => {
    if (mode === 'field-trap') {
      const missedItem =
        personalMissedItems.length > 0
          ? personalMissedItems[missedCursorRef.current % personalMissedItems.length]
          : null
      missedCursorRef.current += 1

      const sys =
        'Mode 1 — Explain a Missed Concept / Field Trap: Contrast real-world tree crew habits against official ISA Certified Arborist exam & ANSI A300-2023 / ANSI Z133 rules. Always include explicit COMMON FIELD TRAP: and OFFICIAL ISA EXAM RULE: blocks, explain the underlying tree biology or rigging physics in plain crew words, and finish with one quick check-for-understanding question.'

      const prompt = missedItem
        ? `Explain why arborists miss this ${DOMAIN_MAP[missedItem.domainId]?.name ?? ''} exam question (${missedItem.reference}):\n"${missedItem.stem}"\nCorrect Exam Answer: "${missedItem.options[missedItem.correctIndex]}"\nContrast the crew shortcut / field trap against the official ISA exam rule.`
        : `Pick one of the top high-frequency ISA Certified Arborist exam field traps (such as flush cuts & wound paint vs. branch collar CODIT, overhead block 2x anchor force, unqualified 10-ft electrical MAD, or alkaline iron chlorosis in urban oaks) in my weakest area (${DOMAIN_MAP[weakestDomains[0]]?.name ?? 'Safe Work Practices'}), contrast crew habit vs. official ANSI/ISA rule, and test me with 1 quick follow-up.`

      void runChatTurn(prompt, {
        resetThread: true,
        customModeSystem: sys,
        modeTag: 'field-trap',
      })
      return
    }

    if (mode === 'scenario-drill') {
      const scenarioFocus =
        SCENARIO_ROTATION[scenarioCursorRef.current % SCENARIO_ROTATION.length]
      scenarioCursorRef.current += 1

      const sys =
        'Mode 2 — Live Job-Site Scenario Drill: First, pitch ONE realistic, detailed arborist job-site scenario with concrete measurements (tree species, DBH, defect/symptoms, voltage/distance, or rigging hardware) and STOP immediately to wait for the user’s field call. Do NOT reveal the answer yet! Once the user replies with their call, grade their decision out of 100 against consolidated ANSI A300 (2023) & ANSI Z133, highlight any safety or exam trap they caught or missed, and ask if they want the next scenario.'

      const prompt = `Pitch me a live job-site decision scenario involving ${scenarioFocus}. Give me the exact site facts and stop so I can make the crew leader call before you grade me against ANSI A300 / ANSI Z133.`

      void runChatTurn(prompt, {
        resetThread: true,
        customModeSystem: sys,
        modeTag: 'scenario-drill',
      })
      return
    }

    if (mode === 'socratic-quiz') {
      const primaryId = weakestDomains[0] ?? 'safe-work-practices'
      const secondaryId = weakestDomains[1] ?? 'pruning'
      const d1 = DOMAIN_MAP[primaryId]
      const d2 = DOMAIN_MAP[secondaryId]
      const m1 = domainMastery[primaryId]
      const m2 = domainMastery[secondaryId]

      const sys = `Mode 3 — Weakest-Domain Socratic Quiz: You are drilling the candidate on their two highest-ROI weak domains:
1) ${d1.name} (${d1.weight}% of exam / ${d1.examQuestions} Qs, ${d1.standardsRef}, current accuracy: ${m1.accuracy !== null ? `${m1.accuracy}%` : 'unattempted'})
2) ${d2.name} (${d2.weight}% of exam / ${d2.examQuestions} Qs, ${d2.standardsRef}, current accuracy: ${m2.accuracy !== null ? `${m2.accuracy}%` : 'unattempted'})
Ask ONE exam-caliber clinical/scenario question at a time (either open reasoning or 4 options A–D) and WAIT for their answer. After they answer, probe why their reasoning works or where the field trap lies, then immediately serve the next question.`

      const prompt = `Start a Socratic drill targeting my highest-ROI weak domains: ${d1.name} (${d1.weight}% exam weight, ${m1.accuracy !== null ? `${m1.accuracy}% accuracy` : '0% drilled'}) and ${d2.name} (${d2.weight}% exam weight). Ask Question #1 now and wait for my response.`

      void runChatTurn(prompt, {
        resetThread: true,
        customModeSystem: sys,
        modeTag: 'socratic-quiz',
      })
      return
    }

    // Mode 4: Formula & Numbers Coach
    const sys =
      'Mode 4 — Formula & Numbers Coach: Walk step-by-step with crystal-clear units through ISA exam math and decision tables (N-P-K lbs bulk fertilizer & WIN %, rigging WLL = MBS / Design Factor & 2x block forces, TPZ radius = DBH inches x 1.0–1.5 ft, and TRAQ Matrix 1 -> Matrix 2). Show every step in plain arithmetic, point out unit-conversion traps, and give the user 1 practice problem to solve on their own before showing its solution.'

    const prompt = FORMULA_DRILL_TOPICS[0].prompt
    void runChatTurn(prompt, {
      resetThread: true,
      customModeSystem: sys,
      modeTag: 'formula-coach',
    })
  }

  const handleResetConversation = () => {
    abortControllerRef.current?.abort()
    setSending(false)
    setMessages([])
    setActiveMode(null)
    setModeSystemPrompt('')
    setChatError(null)
  }

  const activePreset = PROVIDER_PRESETS[config.provider]
  const advisorVisible = !configured || showOfflineAdvisor

  return (
    <div className="mx-auto max-w-5xl space-y-5 pb-10">
      {/* Top Technical Manual Header */}
      <section className="rounded-xl border border-[#D8D5CA] bg-white p-4 sm:p-5 dark:border-[#24382D] dark:bg-[#121D17]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-code inline-flex items-center gap-1.5 rounded-md bg-[#163828] px-2.5 py-1 text-[11px] font-semibold tracking-wider text-white uppercase">
                <HardHat className="h-3.5 w-3.5" />
                Field Coach &amp; Scenario Grader
              </span>
              {configured ? (
                <span className="font-mono-code tabular-nums inline-flex items-center gap-1.5 rounded-md border border-[#163828]/30 bg-[#E9F2EC] px-2.5 py-1 text-[11px] font-semibold text-[#163828] dark:border-[#2D6A4F] dark:bg-[#162C21] dark:text-[#A7F3D0]">
                  <span className="h-2 w-2 rounded-full bg-[#15803D] dark:bg-[#34D399]" />
                  {activePreset.shortLabel} • {config.model}
                </span>
              ) : (
                <span className="font-mono-code inline-flex items-center gap-1.5 rounded-md border border-[#D97706]/40 bg-[#FEF3C7] px-2.5 py-1 text-[11px] font-semibold text-[#92400E] dark:border-[#B45309]/50 dark:bg-[#2B1D0E] dark:text-[#FCD34D]">
                  <WifiOff className="h-3.5 w-3.5" />
                  Offline Advisor Active • No API Key Required
                </span>
              )}
            </div>
            <h1 className="font-display text-xl font-bold tracking-tight text-[#14231B] sm:text-2xl dark:text-[#F0F6F2]">
              ISA Arborist Coach — BYOK &amp; Local Tether
            </h1>
            <p className="max-w-2xl text-sm text-[#4A5A50] dark:text-[#9BB0A3]">
              Grounded in the 10-domain ISA exam blueprint, 4th Ed. Study Guide, consolidated
              ANSI A300 (2023 Clauses 1–15), ANSI Z133, and Upstate SC / National field practice.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {configured && (
              <button
                type="button"
                onClick={() => setShowOfflineAdvisor((v) => !v)}
                aria-expanded={showOfflineAdvisor}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#D8D5CA] bg-[#F4F2EC] px-3 py-2 text-xs font-semibold text-[#14231B] transition-colors hover:bg-[#EAE7DD] dark:border-[#24382D] dark:bg-[#192820] dark:text-[#E6EFE9] dark:hover:bg-[#1F3329]"
              >
                <ClipboardCheck className="h-4 w-4 text-[#B45309]" />
                {showOfflineAdvisor ? 'Hide ROI Prescription' : 'Offline ROI Prescription'}
              </button>
            )}
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-expanded={drawerOpen}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#163828] bg-[#163828] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E4A35]"
            >
              <Settings2 className="h-4 w-4" />
              <span>Provider &amp; Key Setup</span>
              {drawerOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Collapsible Provider & Key Setup Drawer */}
        {drawerOpen && (
          <div className="mt-4 space-y-4 border-t border-[#D8D5CA] pt-4 dark:border-[#24382D]">
            {/* Provider Selector Tabs */}
            <div>
              <span className="font-mono-code mb-2 block text-[11px] font-semibold tracking-wider text-[#4A5A50] uppercase dark:text-[#9BB0A3]">
                1. Select Inference Endpoint
              </span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {(['grok', 'gemini', 'local-openai'] as AIProviderType[]).map((provId) => {
                  const p = PROVIDER_PRESETS[provId]
                  const selected = config.provider === provId
                  return (
                    <button
                      key={provId}
                      type="button"
                      onClick={() => handleSelectProvider(provId)}
                      aria-pressed={selected}
                      className={`flex min-h-[68px] flex-col items-start justify-between rounded-lg border p-3 text-left transition-colors ${
                        selected
                          ? 'border-[#163828] bg-[#E9F2EC] text-[#14231B] dark:border-[#40916C] dark:bg-[#172E22] dark:text-[#F0F6F2]'
                          : 'border-[#D8D5CA] bg-[#F8F7F3] text-[#35463C] hover:bg-[#EFECE4] dark:border-[#24382D] dark:bg-[#0F1813] dark:text-[#B8C9BF] dark:hover:bg-[#18261F]'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-xs font-bold">
                          {provId === 'local-openai' ? (
                            <Server className="h-3.5 w-3.5 text-[#B45309]" />
                          ) : (
                            <Cpu className="h-3.5 w-3.5 text-[#163828] dark:text-[#6EE7B7]" />
                          )}
                          {p.label}
                        </span>
                        {provId === 'local-openai' && (
                          <span className="font-mono-code shrink-0 rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[10px] font-bold text-[#92400E] dark:bg-[#2B1D0E] dark:text-[#FCD34D]">
                            $0 LOCAL
                          </span>
                        )}
                      </div>
                      <span className="mt-1 text-[11.5px] leading-snug text-[#536459] dark:text-[#8CA395]">
                        {p.subtitle}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Credentials, URL & Model Fields */}
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {/* API Key Input */}
              <div className="space-y-1.5">
                <label
                  htmlFor="ai-api-key-input"
                  className="font-mono-code flex items-center justify-between text-[11px] font-semibold tracking-wider text-[#35463C] uppercase dark:text-[#B8C9BF]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <KeyRound className="h-3.5 w-3.5 text-[#B45309]" />
                    API Key {activePreset.requiresApiKey ? '(Required)' : '(Optional)'}
                  </span>
                  {config.apiKey.trim().length > 0 && (
                    <span className="text-[10px] text-[#163828] dark:text-[#6EE7B7]">
                      Key entered ({config.apiKey.trim().length} chars)
                    </span>
                  )}
                </label>
                <div className="relative flex items-center">
                  <input
                    id="ai-api-key-input"
                    type={showKeyPlain ? 'text' : 'password'}
                    autoComplete="off"
                    spellCheck={false}
                    value={config.apiKey}
                    onChange={(e) => updateConfigField({ apiKey: e.target.value })}
                    placeholder={activePreset.keyHint}
                    className="font-mono-code min-h-[44px] w-full rounded-lg border border-[#D8D5CA] bg-[#FAF9F5] py-2 pr-11 pl-3 text-sm text-[#14231B] placeholder:text-[#7D8C82] focus:border-[#163828] focus:outline-none dark:border-[#24382D] dark:bg-[#0C1310] dark:text-[#E6EFE9]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKeyPlain((v) => !v)}
                    aria-label={showKeyPlain ? 'Hide API key' : 'Show API key'}
                    className="absolute right-1.5 inline-flex h-9 w-9 items-center justify-center rounded-md text-[#536459] hover:bg-[#EAE7DD] dark:text-[#9BB0A3] dark:hover:bg-[#1F3329]"
                  >
                    {showKeyPlain ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Model Name Input */}
              <div className="space-y-1.5">
                <label
                  htmlFor="ai-model-input"
                  className="font-mono-code block text-[11px] font-semibold tracking-wider text-[#35463C] uppercase dark:text-[#B8C9BF]"
                >
                  Model Identifier
                </label>
                <input
                  id="ai-model-input"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={config.model}
                  onChange={(e) => updateConfigField({ model: e.target.value })}
                  placeholder={activePreset.defaultModel}
                  className="font-mono-code min-h-[44px] w-full rounded-lg border border-[#D8D5CA] bg-[#FAF9F5] px-3 py-2 text-sm text-[#14231B] focus:border-[#163828] focus:outline-none dark:border-[#24382D] dark:bg-[#0C1310] dark:text-[#E6EFE9]"
                />
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span className="text-[11px] text-[#5C6D62] dark:text-[#8CA395]">Presets:</span>
                  {activePreset.suggestedModels.map((mName) => (
                    <button
                      key={mName}
                      type="button"
                      onClick={() => updateConfigField({ model: mName })}
                      className={`font-mono-code rounded-md border px-2 py-0.5 text-[11px] transition-colors ${
                        config.model === mName
                          ? 'border-[#163828] bg-[#163828] text-white'
                          : 'border-[#D8D5CA] bg-[#F4F2EC] text-[#35463C] hover:bg-[#EAE7DD] dark:border-[#24382D] dark:bg-[#192820] dark:text-[#C5D6CC]'
                      }`}
                    >
                      {mName}
                    </button>
                  ))}
                </div>
              </div>

              {/* Base URL Input */}
              <div className="space-y-1.5 md:col-span-2">
                <label
                  htmlFor="ai-baseurl-input"
                  className="font-mono-code flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-wider text-[#35463C] uppercase dark:text-[#B8C9BF]"
                >
                  <span>Endpoint Base URL</span>
                  {config.provider === 'local-openai' && (
                    <span className="font-sans text-[11px] font-normal normal-case text-[#536459] dark:text-[#9BB0A3]">
                      Replace 127.0.0.1 with your Crook Tether desktop IP for remote RTX 5070 Ti inference
                    </span>
                  )}
                </label>
                <input
                  id="ai-baseurl-input"
                  type="url"
                  autoComplete="off"
                  spellCheck={false}
                  value={config.baseUrl}
                  onChange={(e) => updateConfigField({ baseUrl: e.target.value })}
                  placeholder={activePreset.defaultBaseUrl}
                  className="font-mono-code min-h-[44px] w-full rounded-lg border border-[#D8D5CA] bg-[#FAF9F5] px-3 py-2 text-sm text-[#14231B] focus:border-[#163828] focus:outline-none dark:border-[#24382D] dark:bg-[#0C1310] dark:text-[#E6EFE9]"
                />
                {activePreset.urlPresets && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    <span className="text-[11px] text-[#5C6D62] dark:text-[#8CA395]">
                      Quick ports:
                    </span>
                    {activePreset.urlPresets.map((up) => (
                      <button
                        key={up.url}
                        type="button"
                        onClick={() => updateConfigField({ baseUrl: up.url })}
                        className="font-mono-code rounded-md border border-[#D8D5CA] bg-[#F4F2EC] px-2 py-0.5 text-[11px] text-[#35463C] hover:bg-[#EAE7DD] dark:border-[#24382D] dark:bg-[#192820] dark:text-[#C5D6CC]"
                      >
                        {up.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Security Note & Drawer Actions */}
            <div className="flex flex-col gap-3 rounded-lg border border-[#D8D5CA] bg-[#F4F2EC] p-3 sm:flex-row sm:items-center sm:justify-between dark:border-[#24382D] dark:bg-[#0C1310]">
              <div className="flex items-start gap-2 text-xs text-[#2C3E34] dark:text-[#B8C9BF]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#163828] dark:text-[#6EE7B7]" />
                <span>
                  Saved only on this phone. Never sent anywhere except your selected AI endpoint.
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveConfig}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#163828] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E4A35]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Save &amp; Activate
                </button>
                <button
                  type="button"
                  onClick={() => void handleTestConnection()}
                  disabled={testStatus.state === 'testing'}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#B45309] bg-[#FEF3C7] px-3.5 py-2 text-xs font-semibold text-[#78350F] transition-colors hover:bg-[#FDE68A] disabled:opacity-60 dark:border-[#B45309]/70 dark:bg-[#2B1D0E] dark:text-[#FCD34D]"
                >
                  {testStatus.state === 'testing' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <RefreshCw className="h-4 w-4" />
                  )}
                  Test Connection
                </button>
                <button
                  type="button"
                  onClick={handleClearKey}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#D8D5CA] bg-white px-3 py-2 text-xs font-semibold text-[#991B1B] transition-colors hover:bg-[#FEE2E2] dark:border-[#3A2323] dark:bg-[#1A1212] dark:text-[#FCA5A5]"
                >
                  <Trash2 className="h-4 w-4" />
                  Clear Key
                </button>
              </div>
            </div>

            {/* Save / Test Feedback Banner */}
            {saveNotice && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-2 rounded-lg border border-[#163828]/30 bg-[#E9F2EC] px-3 py-2 text-xs font-medium text-[#163828] dark:border-[#2D6A4F] dark:bg-[#152A1F] dark:text-[#A7F3D0]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{saveNotice}</span>
              </div>
            )}

            {testStatus.state === 'ok' && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-lg border border-[#15803D]/35 bg-[#DCFCE7]/70 p-3 text-xs text-[#14532D] dark:border-[#22C55E]/40 dark:bg-[#11261B] dark:text-[#BBF7D0]"
              >
                <div className="font-mono-code tabular-nums mb-1 font-bold">
                  LINK VERIFIED • {testStatus.latencyMs} ms round-trip
                </div>
                <p className="leading-snug">{testStatus.message}</p>
              </div>
            )}

            {testStatus.state === 'error' && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-[#B91C1C]/35 bg-[#FEE2E2]/80 p-3 text-xs text-[#7F1D1D] dark:border-[#EF4444]/40 dark:bg-[#291414] dark:text-[#FECACA]"
              >
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <div className="leading-relaxed">{testStatus.message}</div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Active Seed Context Banner (from Practice Quiz / Exam Simulator "Ask AI Coach Why") */}
      {seed && (
        <section className="rounded-xl border border-[#B45309]/45 bg-[#FEF3C7]/75 p-4 dark:border-[#B45309]/60 dark:bg-[#24190C]">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-code rounded-md bg-[#B45309] px-2 py-0.5 text-[11px] font-bold text-white uppercase">
                  Missed Question Context
                </span>
                {seed.domainId && DOMAIN_MAP[seed.domainId] && (
                  <span className="font-mono-code rounded-md border border-[#B45309]/35 bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-[#78350F] dark:bg-[#18120B] dark:text-[#FDE68A]">
                    Domain {DOMAIN_MAP[seed.domainId].number}: {DOMAIN_MAP[seed.domainId].shortName}
                  </span>
                )}
              </div>
              <h2 className="text-sm font-bold text-[#14231B] dark:text-[#FEF3C7]">
                {seed.title}
              </h2>
              {!configured && (
                <p className="text-xs text-[#78350F] dark:text-[#FCD34D]">
                  Your question prompt is pre-filled in the coach box below. Open{' '}
                  <strong>Provider &amp; Key Setup</strong> above to run live AI analysis, or review
                  your domain prescription right here.
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {seed.domainId && onNavigateDomain && (
                <button
                  type="button"
                  onClick={() => onNavigateDomain(seed.domainId!)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#163828] bg-[#163828] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E4A35]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Open Domain Chapter
                </button>
              )}
              {onClearSeed && (
                <button
                  type="button"
                  onClick={onClearSeed}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-[#B45309]/40 bg-white px-3 py-1.5 text-xs font-semibold text-[#78350F] hover:bg-[#FDE68A]/40 dark:bg-[#18120B] dark:text-[#FDE68A]"
                >
                  Dismiss Context
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 4 One-Tap Arborist Study Modes */}
      <section aria-label="Arborist Study Modes" className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-mono-code text-xs font-bold tracking-wider text-[#35463C] uppercase dark:text-[#9BB0A3]">
            One-Tap Arborist Study Modes
          </h2>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleResetConversation}
              className="inline-flex items-center gap-1 rounded-md border border-[#D8D5CA] bg-white px-2.5 py-1 text-xs font-semibold text-[#35463C] hover:bg-[#EFECE4] dark:border-[#24382D] dark:bg-[#121D17] dark:text-[#C5D6CC]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              New Session
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Mode 1 */}
          <button
            type="button"
            onClick={() => launchStudyMode('field-trap')}
            className={`group flex min-h-[96px] flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
              activeMode === 'field-trap'
                ? 'border-[#163828] bg-[#E9F2EC] dark:border-[#40916C] dark:bg-[#162C21]'
                : 'border-[#D8D5CA] bg-white hover:border-[#163828]/60 hover:bg-[#FAF9F5] dark:border-[#24382D] dark:bg-[#121D17] dark:hover:bg-[#17261E]'
            }`}
          >
            <div className="flex w-full items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FEF3C7] text-[#B45309] dark:bg-[#2B1D0E] dark:text-[#FBBF24]">
                  <AlertTriangle className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-bold text-[#14231B] dark:text-[#F0F6F2]">
                    1. Explain a Missed Concept / Field Trap
                  </div>
                  <div className="font-mono-code tabular-nums text-[11px] text-[#B45309] dark:text-[#FBBF24]">
                    {personalMissedItems.length > 0
                      ? `Pulls from your ${missedQuestionIds.length} missed quiz item(s)`
                      : 'Crew Habit vs. ANSI A300 / Z133 Rule'}
                  </div>
                </div>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#5C6D62] transition-transform group-hover:translate-x-0.5 dark:text-[#8CA395]" />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#4A5A50] dark:text-[#9BB0A3]">
              Contrasts real-world tree crew shortcuts (flush cuts, 2x block loads, 10-ft MAD)
              against official Pearson VUE exam rules.
            </p>
          </button>

          {/* Mode 2 */}
          <button
            type="button"
            onClick={() => launchStudyMode('scenario-drill')}
            className={`group flex min-h-[96px] flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
              activeMode === 'scenario-drill'
                ? 'border-[#163828] bg-[#E9F2EC] dark:border-[#40916C] dark:bg-[#162C21]'
                : 'border-[#D8D5CA] bg-white hover:border-[#163828]/60 hover:bg-[#FAF9F5] dark:border-[#24382D] dark:bg-[#121D17] dark:hover:bg-[#17261E]'
            }`}
          >
            <div className="flex w-full items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E9F2EC] text-[#163828] dark:bg-[#1C3528] dark:text-[#6EE7B7]">
                  <Compass className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-bold text-[#14231B] dark:text-[#F0F6F2]">
                    2. Live Job-Site Scenario Drill
                  </div>
                  <div className="font-mono-code text-[11px] text-[#163828] dark:text-[#6EE7B7]">
                    Upstate SC &amp; National Crew Calls
                  </div>
                </div>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#5C6D62] transition-transform group-hover:translate-x-0.5 dark:text-[#8CA395]" />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#4A5A50] dark:text-[#9BB0A3]">
              Pitches a realistic risk, electrical MAD, rigging, or oak/pine diagnosis call, waits
              for your decision, then grades you against ANSI standards.
            </p>
          </button>

          {/* Mode 3 */}
          <button
            type="button"
            onClick={() => launchStudyMode('socratic-quiz')}
            className={`group flex min-h-[96px] flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
              activeMode === 'socratic-quiz'
                ? 'border-[#163828] bg-[#E9F2EC] dark:border-[#40916C] dark:bg-[#162C21]'
                : 'border-[#D8D5CA] bg-white hover:border-[#163828]/60 hover:bg-[#FAF9F5] dark:border-[#24382D] dark:bg-[#121D17] dark:hover:bg-[#17261E]'
            }`}
          >
            <div className="flex w-full items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E9F2EC] text-[#163828] dark:bg-[#1C3528] dark:text-[#6EE7B7]">
                  <Target className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-bold text-[#14231B] dark:text-[#F0F6F2]">
                    3. Weakest-Domain Socratic Quiz
                  </div>
                  <div className="font-mono-code tabular-nums text-[11px] text-[#163828] dark:text-[#6EE7B7]">
                    Next target: {DOMAIN_MAP[weakestDomains[0]]?.shortName} (
                    {DOMAIN_MAP[weakestDomains[0]]?.weight}% wt)
                  </div>
                </div>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#5C6D62] transition-transform group-hover:translate-x-0.5 dark:text-[#8CA395]" />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#4A5A50] dark:text-[#9BB0A3]">
              Reads your live mastery telemetry to drill your lowest high-weight exam domains one
              question at a time.
            </p>
          </button>

          {/* Mode 4 */}
          <button
            type="button"
            onClick={() => launchStudyMode('formula-coach')}
            className={`group flex min-h-[96px] flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
              activeMode === 'formula-coach'
                ? 'border-[#163828] bg-[#E9F2EC] dark:border-[#40916C] dark:bg-[#162C21]'
                : 'border-[#D8D5CA] bg-white hover:border-[#163828]/60 hover:bg-[#FAF9F5] dark:border-[#24382D] dark:bg-[#121D17] dark:hover:bg-[#17261E]'
            }`}
          >
            <div className="flex w-full items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FEF3C7] text-[#B45309] dark:bg-[#2B1D0E] dark:text-[#FBBF24]">
                  <Calculator className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-bold text-[#14231B] dark:text-[#F0F6F2]">
                    4. Formula &amp; Numbers Coach
                  </div>
                  <div className="font-mono-code text-[11px] text-[#B45309] dark:text-[#FBBF24]">
                    N-P-K • WLL &amp; Blocks • TPZ • TRAQ
                  </div>
                </div>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#5C6D62] transition-transform group-hover:translate-x-0.5 dark:text-[#8CA395]" />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#4A5A50] dark:text-[#9BB0A3]">
              Step-by-step arithmetic coaching for fertilizer bags, rigging safety factors, root
              protection radii, and TRAQ risk matrices.
            </p>
          </button>
        </div>

        {/* Formula Sub-Topic Quick Bar when Mode 4 is selected or for 1-tap calculation drills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="font-mono-code text-[11px] font-semibold text-[#5C6D62] uppercase dark:text-[#8CA395]">
            Quick Math Drills:
          </span>
          {FORMULA_DRILL_TOPICS.map((ft) => (
            <button
              key={ft.id}
              type="button"
              onClick={() =>
                void runChatTurn(ft.prompt, {
                  resetThread: true,
                  customModeSystem:
                    'Mode 4 — Formula & Numbers Coach: Walk step-by-step through the calculation in plain arithmetic, show common exam unit traps, and end with 1 practice calculation for the arborist to solve.',
                  modeTag: 'formula-coach',
                })
              }
              className="rounded-md border border-[#D8D5CA] bg-white px-2.5 py-1.5 text-xs font-medium text-[#2C3E34] transition-colors hover:border-[#163828] hover:bg-[#E9F2EC] dark:border-[#24382D] dark:bg-[#121D17] dark:text-[#C5D6CC] dark:hover:bg-[#172C21]"
            >
              {ft.label}
            </button>
          ))}
        </div>
      </section>

      {/* Active Chat Workspace */}
      <section className="rounded-xl border border-[#D8D5CA] bg-white dark:border-[#24382D] dark:bg-[#121D17]">
        <div className="flex items-center justify-between border-b border-[#D8D5CA] px-4 py-3 dark:border-[#24382D]">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-[#163828] dark:text-[#6EE7B7]" />
            <span className="text-xs font-bold tracking-wide text-[#14231B] uppercase dark:text-[#E6EFE9]">
              Arborist Coach Console
            </span>
          </div>
          <span className="font-mono-code tabular-nums text-[11px] text-[#5C6D62] dark:text-[#8CA395]">
            {messages.length} {messages.length === 1 ? 'message' : 'messages'}
          </span>
        </div>

        {/* Conversation Thread */}
        {messages.length > 0 ? (
          <div className="max-h-[540px] space-y-3.5 overflow-y-auto p-4">
            {messages.map((msg, idx) => {
              const isUser = msg.role === 'user'
              return (
                <div
                  key={msg.id ?? idx}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[92%] rounded-xl px-4 py-3 sm:max-w-[85%] ${
                      isUser
                        ? 'bg-[#163828] text-white'
                        : 'border border-[#D8D5CA] bg-[#F8F7F3] text-[#14231B] dark:border-[#24382D] dark:bg-[#0C1310] dark:text-[#E6EFE9]'
                    }`}
                  >
                    <div
                      className={`font-mono-code mb-1 text-[10.5px] font-semibold uppercase ${
                        isUser
                          ? 'text-[#B7DFC7]'
                          : 'text-[#163828] dark:text-[#6EE7B7]'
                      }`}
                    >
                      {isUser ? 'Candidate Arborist' : `ISA BCMA Coach (${activePreset.shortLabel})`}
                    </div>
                    {isUser ? (
                      <p className="whitespace-pre-wrap text-[14.5px] leading-relaxed">
                        {msg.content}
                      </p>
                    ) : (
                      <FormattedCoachMessage content={msg.content} />
                    )}
                  </div>
                </div>
              )
            })}

            {sending && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2.5 rounded-xl border border-[#D8D5CA] bg-[#F8F7F3] px-4 py-3 text-xs font-medium text-[#35463C] dark:border-[#24382D] dark:bg-[#0C1310] dark:text-[#B8C9BF]">
                  <Loader2 className="h-4 w-4 animate-spin text-[#163828] dark:text-[#6EE7B7]" />
                  <span>
                    Consulting ANSI A300-2023 &amp; 4th Ed. Study Guide ({config.model})...
                  </span>
                </div>
              </div>
            )}
            <div ref={threadBottomRef} />
          </div>
        ) : (
          <div className="px-4 py-5 text-center sm:px-6">
            <p className="mx-auto max-w-xl text-xs leading-relaxed text-[#536459] dark:text-[#9BB0A3]">
              {configured
                ? 'Tap any of the 4 Arborist Study Modes above to launch a guided drill, or ask any question about CODIT, ANSI A300-2023 pruning/cabling, ANSI Z133 electrical MAD, rigging blocks, or Upstate SC tree diagnosis below.'
                : 'No cloud API key or local Tether URL is active yet. You can connect Grok, Gemini, or your Local RTX 5070 Ti via "Provider & Key Setup" above — or study offline immediately with your personalized Readiness & ROI Prescription below.'}
            </p>
          </div>
        )}

        {/* Error Diagnostic Callout */}
        {chatError && (
          <div className="px-4 pb-3">
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-[#B91C1C]/40 bg-[#FEE2E2]/80 p-3 text-xs text-[#7F1D1D] dark:border-[#EF4444]/45 dark:bg-[#291414] dark:text-[#FECACA]"
            >
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <div className="space-y-1 leading-relaxed">
                <div className="font-bold">Coach Connection Diagnostic</div>
                <div>{chatError}</div>
              </div>
            </div>
          </div>
        )}

        {/* Composer Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (!sending && input.trim()) {
              void runChatTurn(input)
            }
          }}
          className="border-t border-[#D8D5CA] bg-[#FAF9F5] p-3 sm:p-4 dark:border-[#24382D] dark:bg-[#0F1813]"
        >
          <label htmlFor="arborist-coach-prompt" className="sr-only">
            Ask your ISA Arborist Coach a question or answer the scenario
          </label>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end">
            <textarea
              id="arborist-coach-prompt"
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  if (!sending && input.trim()) {
                    void runChatTurn(input)
                  }
                }
              }}
              placeholder={
                activeMode === 'scenario-drill'
                  ? 'Type your crew leader call (MAD clearance, rigging setup, pruning cut, or PHC action) to get graded...'
                  : 'Ask any ISA exam question (e.g., "Why does an overhead rigging block double anchor load?" or "Willow oak yellow upper leaves near concrete?")...'
              }
              className="min-h-[54px] flex-1 resize-y rounded-lg border border-[#D8D5CA] bg-white px-3 py-2.5 text-sm text-[#14231B] placeholder:text-[#7D8C82] focus:border-[#163828] focus:outline-none dark:border-[#24382D] dark:bg-[#121D17] dark:text-[#E6EFE9]"
            />
            {sending ? (
              <button
                type="button"
                onClick={handleStopRequest}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#B91C1C] bg-[#FEE2E2] px-4 py-2.5 text-xs font-bold text-[#991B1B] transition-colors hover:bg-[#FECACA] dark:bg-[#2B1414] dark:text-[#FCA5A5]"
              >
                <Square className="h-3.5 w-3.5 fill-current" />
                Stop
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#163828] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1E4A35] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                Send to Coach
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Zero-Key Built-In Offline Study Advisor (Always shown when unconfigured, toggleable anytime) */}
      {advisorVisible && (
        <section
          aria-label="Offline Readiness and Study Prescription"
          className="space-y-4 rounded-xl border border-[#D8D5CA] bg-white p-4 sm:p-5 dark:border-[#24382D] dark:bg-[#121D17]"
        >
          <div className="flex flex-col gap-2 border-b border-[#D8D5CA] pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-[#24382D]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-code inline-flex items-center gap-1.5 rounded-md bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400E] uppercase dark:bg-[#2B1D0E] dark:text-[#FCD34D]">
                  <Wrench className="h-3.5 w-3.5" />
                  Zero-Key Built-In Offline Study Advisor
                </span>
                <span className="font-mono-code tabular-nums text-[11px] text-[#5C6D62] dark:text-[#9BB0A3]">
                  100% On-Device Telemetry
                </span>
              </div>
              <h2 className="font-display mt-1 text-lg font-bold text-[#14231B] dark:text-[#F0F6F2]">
                Offline Readiness &amp; Weighted Exam ROI Prescription
              </h2>
            </div>

            {!configured && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-lg border border-[#163828] bg-[#E9F2EC] px-3 py-1.5 text-xs font-semibold text-[#163828] hover:bg-[#D8E9DF] dark:border-[#40916C] dark:bg-[#162C21] dark:text-[#A7F3D0]"
              >
                <KeyRound className="h-3.5 w-3.5" />
                Connect BYOK / Local Tether
              </button>
            )}
          </div>

          {/* Telemetry Summary Metrics */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-lg border border-[#D8D5CA] bg-[#F8F7F3] p-3 dark:border-[#24382D] dark:bg-[#0C1310]">
              <div className="font-mono-code text-[11px] font-semibold text-[#5C6D62] uppercase dark:text-[#8CA395]">
                Weighted Readiness
              </div>
              <div className="font-mono-code tabular-nums mt-1 text-xl font-bold text-[#14231B] dark:text-[#F0F6F2]">
                {readinessScore}%
              </div>
              <div className="font-mono-code tabular-nums mt-0.5 text-[11px] text-[#B45309] dark:text-[#FBBF24]">
                {isExamReady
                  ? `+${readinessScore - ISA_PASSING_SCORE}% above ${ISA_PASSING_SCORE}% pass`
                  : `${ISA_PASSING_SCORE - readinessScore}% to ${ISA_PASSING_SCORE}% ISA pass`}
              </div>
            </div>

            <div className="rounded-lg border border-[#D8D5CA] bg-[#F8F7F3] p-3 dark:border-[#24382D] dark:bg-[#0C1310]">
              <div className="font-mono-code text-[11px] font-semibold text-[#5C6D62] uppercase dark:text-[#8CA395]">
                Chapters Completed
              </div>
              <div className="font-mono-code tabular-nums mt-1 text-xl font-bold text-[#14231B] dark:text-[#F0F6F2]">
                {progress.completedChapters.length} / {DOMAINS.length}
              </div>
              <div className="mt-0.5 text-[11px] text-[#536459] dark:text-[#9BB0A3]">
                10 ISA Domains
              </div>
            </div>

            <div className="rounded-lg border border-[#D8D5CA] bg-[#F8F7F3] p-3 dark:border-[#24382D] dark:bg-[#0C1310]">
              <div className="font-mono-code text-[11px] font-semibold text-[#5C6D62] uppercase dark:text-[#8CA395]">
                Missed Vault Queue
              </div>
              <div className="font-mono-code tabular-nums mt-1 text-xl font-bold text-[#14231B] dark:text-[#F0F6F2]">
                {missedQuestionIds.length}
              </div>
              <div className="font-mono-code tabular-nums mt-0.5 text-[11px] text-[#536459] dark:text-[#9BB0A3]">
                {totalQuestionsAttempted} total responses
              </div>
            </div>

            <div className="rounded-lg border border-[#D8D5CA] bg-[#F8F7F3] p-3 dark:border-[#24382D] dark:bg-[#0C1310]">
              <div className="font-mono-code text-[11px] font-semibold text-[#5C6D62] uppercase dark:text-[#8CA395]">
                Exam Countdown
              </div>
              <div className="font-mono-code tabular-nums mt-1 text-xl font-bold text-[#14231B] dark:text-[#F0F6F2]">
                {daysUntilExam !== null ? `${daysUntilExam}d` : '—'}
              </div>
              <div className="font-mono-code tabular-nums mt-0.5 text-[11px] text-[#536459] dark:text-[#9BB0A3]">
                Target: {progress.examDate}
              </div>
            </div>
          </div>

          {/* Priority Domain Weight ROI Table */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono-code text-xs font-bold tracking-wider text-[#163828] uppercase dark:text-[#6EE7B7]">
                Highest-ROI Study Targets (Exam Weight × Mastery Deficit)
              </h3>
              <span className="text-xs text-[#536459] dark:text-[#9BB0A3]">
                Ranked by recoverable overall exam percentage points
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {topRoiDomains.map(({ meta, mastery, recoverablePoints, prescription }, rankIdx) => (
                <div
                  key={meta.id}
                  className="flex flex-col justify-between rounded-lg border border-[#D8D5CA] bg-[#FAF9F5] p-3.5 dark:border-[#24382D] dark:bg-[#0C1310]"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-code tabular-nums rounded bg-[#163828] px-2 py-0.5 text-[11px] font-bold text-white">
                        PRIORITY #{rankIdx + 1} • +{recoverablePoints} PTS ROI
                      </span>
                      <span className="font-mono-code tabular-nums text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
                        {meta.weight}% Wt ({meta.examQuestions}/200 Qs)
                      </span>
                    </div>

                    <div>
                      <div className="text-sm font-bold text-[#14231B] dark:text-[#F0F6F2]">
                        Domain {meta.number}: {meta.name}
                      </div>
                      <div className="font-mono-code tabular-nums text-[11px] text-[#536459] dark:text-[#9BB0A3]">
                        Accuracy:{' '}
                        {mastery.accuracy !== null
                          ? `${mastery.accuracy}% (${mastery.correct}/${mastery.attempted})`
                          : 'Unattempted'}{' '}
                        • Chapter: {mastery.chapterDone ? 'Completed' : 'Unread'} • {meta.standardsRef}
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-[#35463C] dark:text-[#B8C9BF]">
                      {prescription}
                    </p>
                  </div>

                  {onNavigateDomain && (
                    <div className="mt-3 pt-1">
                      <button
                        type="button"
                        onClick={() => onNavigateDomain(meta.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#163828] bg-white px-3 py-1.5 text-xs font-semibold text-[#163828] transition-colors hover:bg-[#E9F2EC] dark:border-[#40916C] dark:bg-[#121D17] dark:text-[#A7F3D0] dark:hover:bg-[#182C22]"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Open Domain {meta.number} Chapter
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Personal Missed Questions OR Core High-Yield Field Traps */}
          {personalMissedItems.length > 0 ? (
            <div className="space-y-2.5 pt-1">
              <h3 className="font-mono-code text-xs font-bold tracking-wider text-[#B45309] uppercase dark:text-[#FBBF24]">
                Your Recent Missed Exam Items — Instant Offline Breakdown
              </h3>
              <div className="space-y-2.5">
                {personalMissedItems.map((q) => {
                  const dMeta = DOMAIN_MAP[q.domainId]
                  return (
                    <div
                      key={q.id}
                      className="rounded-lg border border-[#D8D5CA] bg-[#F8F7F3] p-3.5 dark:border-[#24382D] dark:bg-[#0C1310]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-code text-[11px] font-bold text-[#163828] dark:text-[#6EE7B7]">
                          {dMeta ? `Domain ${dMeta.number}: ${dMeta.shortName}` : q.domainId} •{' '}
                          {q.topic}
                        </span>
                        <span className="font-mono-code text-[11px] text-[#5C6D62] dark:text-[#8CA395]">
                          {q.reference}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-semibold text-[#14231B] dark:text-[#F0F6F2]">
                        {q.stem}
                      </p>
                      <div className="mt-2 rounded-md border border-[#163828]/25 bg-[#E9F2EC] px-2.5 py-1.5 text-xs text-[#142E21] dark:border-[#2D6A4F]/50 dark:bg-[#14281E] dark:text-[#D1FAE5]">
                        <strong>Official Answer:</strong> {q.options[q.correctIndex]}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#35463C] dark:text-[#B8C9BF]">
                        {q.explanation}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-2.5 pt-1">
              <h3 className="font-mono-code text-xs font-bold tracking-wider text-[#B45309] uppercase dark:text-[#FBBF24]">
                Top 5 ISA Exam Field Traps (Crew Habit vs. Official ANSI / Textbook Rule)
              </h3>
              <div className="space-y-2.5">
                {CORE_OFFLINE_FIELD_TRAPS.map((trap) => (
                  <div
                    key={trap.id}
                    className="rounded-lg border border-[#D8D5CA] bg-[#F8F7F3] p-3.5 dark:border-[#24382D] dark:bg-[#0C1310]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#14231B] dark:text-[#F0F6F2]">
                        {trap.title}
                      </span>
                      <span className="font-mono-code text-[11px] text-[#5C6D62] dark:text-[#8CA395]">
                        {trap.standard}
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-2">
                      <div className="rounded-md border border-[#D97706]/35 bg-[#FEF3C7]/70 px-2.5 py-2 text-xs text-[#78350F] dark:border-[#B45309]/50 dark:bg-[#261A0D] dark:text-[#FDE68A]">
                        <span className="font-mono-code block text-[10.5px] font-bold uppercase">
                          Common Field Habit
                        </span>
                        {trap.crewHabit}
                      </div>
                      <div className="rounded-md border border-[#163828]/30 bg-[#E9F2EC] px-2.5 py-2 text-xs text-[#142E21] dark:border-[#2D6A4F]/50 dark:bg-[#14281E] dark:text-[#D1FAE5]">
                        <span className="font-mono-code block text-[10.5px] font-bold uppercase">
                          Official ISA Exam Rule
                        </span>
                        {trap.examRule}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  )
}

export default AITutor
