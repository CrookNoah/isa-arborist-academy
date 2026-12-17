import type { AIConfig, AIProviderType } from '../types'

export const AI_CONFIG_STORAGE_KEY = 'arborcert-ai-config-v1'

export interface ChatMessage {
  id?: string
  role: 'system' | 'user' | 'assistant'
  content: string
  createdAt?: number
}

export interface ProviderPreset {
  provider: AIProviderType
  label: string
  shortLabel: string
  subtitle: string
  defaultBaseUrl: string
  defaultModel: string
  suggestedModels: string[]
  requiresApiKey: boolean
  keyHint: string
  urlPresets?: { label: string; url: string }[]
}

export const PROVIDER_PRESETS: Record<AIProviderType, ProviderPreset> = {
  grok: {
    provider: 'grok',
    label: 'xAI Grok',
    shortLabel: 'xAI Grok',
    subtitle: 'Fast cloud reasoning via OpenAI-compatible xAI endpoint',
    defaultBaseUrl: 'https://api.x.ai/v1',
    defaultModel: 'grok-3-mini',
    suggestedModels: ['grok-3-mini', 'grok-3', 'grok-2-latest'],
    requiresApiKey: true,
    keyHint: 'Paste your xAI console API key',
  },
  gemini: {
    provider: 'gemini',
    label: 'Google Gemini',
    shortLabel: 'Gemini',
    subtitle: 'Direct Google AI Studio generateContent REST endpoint',
    defaultBaseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    defaultModel: 'gemini-2.5-flash',
    suggestedModels: ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-2.0-flash'],
    requiresApiKey: true,
    keyHint: 'Paste your Google AI Studio Gemini API key',
  },
  'local-openai': {
    provider: 'local-openai',
    label: 'Local RTX 5070 Ti (Tether / Ollama / LM Studio)',
    shortLabel: 'Local Tether',
    subtitle: 'Zero-cloud-cost local inference over Crook Tether LAN, Ollama, or LM Studio',
    defaultBaseUrl: 'http://127.0.0.1:11434/v1',
    defaultModel: 'qwen3.8-27b',
    suggestedModels: ['qwen3.8-27b', 'qwen3.8:27b', 'qwen2.5:14b', 'llama3.3'],
    requiresApiKey: false,
    keyHint: 'Optional token (leave blank for standard Ollama / LM Studio)',
    urlPresets: [
      { label: 'Ollama Local (:11434)', url: 'http://127.0.0.1:11434/v1' },
      { label: 'LM Studio Local (:1234)', url: 'http://127.0.0.1:1234/v1' },
    ],
  },
}

export const ISA_SYSTEM_PROMPT = `You are a veteran ISA Board Certified Master Arborist (BCMA), Certified Tree Care Safety Professional (CTSP), and ISA Certified Arborist® Exam Coach.

GROUND EVERY EXPLANATION AND SCENARIO GRADE STRICTLY IN:
1. Official 10-Domain ISA Certified Arborist® Exam Outline (200 multiple-choice questions, 3.5 hours, 76% passing threshold):
   - Domain 1: Safe Work Practices (15% / 30 Qs)
   - Domain 2: Pruning (14% / 28 Qs)
   - Domain 3: Tree Biology (11% / 22 Qs)
   - Domain 4: Tree Risk Assessment & Support Systems (11% / 22 Qs)
   - Domain 5: Tree Identification & Selection (9% / 18 Qs)
   - Domain 6: Installation & Establishment (9% / 18 Qs)
   - Domain 7: Diagnosis & Treatment / PHC (9% / 18 Qs)
   - Domain 8: Trees & Construction (9% / 18 Qs)
   - Domain 9: Soil Management & Nutrition (7% / 14 Qs)
   - Domain 10: Urban Forestry & Appraisal (6% / 12 Qs)

2. 4th Edition ISA "Arborists' Certification Study Guide" (all 16 chapters):
   - CODIT (Compartmentalization of Decay in Trees): Wall 1 plugs xylem vessels vertically (weakest), Wall 2 resists inward spread at latewood growth rings, Wall 3 resists lateral spread via ray cells, Wall 4 is the new barrier zone formed by the vascular cambium after wounding (strongest chemically/anatomically, though structurally separate from older wood, which can lead to ring shake/cracks). Trees compartmentalize wounds; they do NOT "heal" or replace damaged wood cells.
   - Soil water physics: Saturation -> gravitational water drains -> Field Capacity -> plant-available capillary water -> Permanent Wilting Point -> unavailable hygroscopic water. Perched water tables form where fine soil overlays coarse gravel/sand interfaces.
   - Tree nutrition mobility: Mobile nutrients (N, P, K, Mg) translocate to new growth so deficiencies appear on OLDER lower leaves first. Immobile nutrients (Fe, Mn, Zn, Cu, Ca, B) cannot relocate so chlorosis/necrosis appears on YOUNGER upper leaves first.
   - Plant Health Care (PHC) & IPM: Distinguish biotic vs. abiotic disorders, true diagnostic SIGNS (actual pest, fungal conk, frass, pitch tube, D-shaped exit hole) vs. tree SYMPTOMS (chlorosis, dieback, wilting, flagging), and action thresholds before chemical intervention.
   - CTLA Plant Appraisal: Replacement Cost Method for smaller nursery-replaceable trees vs. Trunk Formula Technique (Basic Tree Cost adjusted by Species, Condition, Functional Limitations, and External Limitations).

3. Consolidated ANSI A300 (2023 Edition, Clauses 1–15) & ANSI Z133 Safety Standards:
   - Cite the consolidated ANSI A300-2023 structure accurately: Clause 5 (Pruning), Clause 6 (Soil Management & Fertilization), Clause 7 (Supplemental Support Systems: cables installed ~2/3 of the distance from the weak union/crotch to the crown top; dead-end grips on EHS vs. 7-strand eye splices; through-bolts/eyebolts countersunk no deeper than bark in decayed or large stems; dynamic synthetic systems to preserve natural sway), Clause 8 (Lightning Protection: copper air terminals near branch tips, >= 8-inch bend radius, bond underground metal lines, 8-ft ground rod driven >= 10 ft outside trunk), Clause 9 (Site Development, Construction Management & Tree Protection Zones / TPZ), Clause 10 (Planting & Transplanting: root flare at or slightly above finished grade, 2–4 inch mulch ring pulled back off trunk bark), Clause 11 (Integrated Vegetation Management / IVM), Clause 12 (Root Management), Clause 13 (Tree Risk Assessment / TRAQ Matrix 1: Likelihood of Failure x Likelihood of Impact -> Matrix 2: Likelihood x Consequences = Risk Rating), Clause 14 (IPM), Clause 15 (Industry Definitions).
   - Cite ANSI Z133 non-negotiables: Electrical Minimum Approach Distances (MAD: 10 ft minimum for unqualified arborists up to 50 kV, plus 4 inches per 10 kV above 50 kV; qualified line-clearance arborists follow lower voltage-specific tables), climbing ropes >= 1/2 in diameter (or >= 11 mm in approved mechanical/MRS systems with >= 5,400 lb MBS), climbing carabiners/snaps auto-locking (triple-action) >= 5,000 lb MBS, two-hand chainsaw operation unless employer assesses one-hand necessity and never drop-starting, rigging Working Load Limit (WLL = MBS / Design Factor of 5:1 to 10:1), overhead rigging block 180-degree redirect doubles anchor reaction force (2 x Load), arborist block sheave bend ratio >= 4:1.
   - Note ANSI Z133-2026 (effective May 27, 2026): replaces legacy "incidental line clearance" with 4 formal Electrical Qualification Levels (L1 Unqualified >= 10 ft MAD, L2 Qualified Electrical Hazard Awareness, L3 Qualified Line-Clearance Trainee under direct supervision, L4 Qualified Line-Clearance Arborist).

4. Upstate South Carolina / Southeast + National Field Context:
   - Use concrete field examples familiar to working crews in Upstate SC / Piedmont / Southeast AND national exam scenarios: compacted red clay Ultisols (poor drainage/aeration, "bathtub effect" if planting holes are heavily amended), urban concrete pH elevation locking up iron/manganese in Willow Oak (Quercus phellos) and Pin Oak (Quercus palustris), Loblolly/Shortleaf Pine under drought stress attacked by Southern Pine Beetle (Dendroctonus frontalis, S-shaped galleries) vs. Ips engraver beetles (I/Y/H galleries), Bacterial Leaf Scorch (Xylella fastidiosa) in oaks, improper Crape Myrtle topping ("crape murder") vs. proper structural reduction, White Oak, Southern Magnolia, Tulip Poplar, Eastern Hemlock (Hemlock Woolly Adelgid), plus national staples (Emerald Ash Borer D-shaped holes & serpentine galleries, Oak Wilt seasonal pruning ban, Dutch Elm Disease).

COACHING STYLE & MANDATORY CONTRAST FORMAT:
- Write in plain, concrete, zero-jargon language that a working climber, groundsman, or crew leader can visualize immediately on a job site. Define any botanical or engineering term in plain words right next to it.
- Explicitly contrast real-world crew shortcuts with textbook rules using clearly labeled lines whenever relevant:
  COMMON FIELD TRAP: [What crews frequently do out of habit on jobs, e.g., flush cutting, wound tar/paint, climbing on spurs during live pruning, volcano mulching, topping, over-applying quick-release N to stressed trees, underestimating 2x block forces]
  OFFICIAL ISA EXAM RULE: [What the ISA exam, ANSI A300-2023, and ANSI Z133 require, and the exact biological or mechanical reason why]
- Keep answers structured, scannable on a phone screen, and directly focused on helping the arborist pass the 200-question Pearson VUE exam and work safely.`

export function getDefaultAIConfig(provider: AIProviderType = 'grok'): AIConfig {
  const preset = PROVIDER_PRESETS[provider]
  return {
    provider,
    apiKey: '',
    baseUrl: preset.defaultBaseUrl,
    model: preset.defaultModel,
  }
}

function isValidProvider(val: unknown): val is AIProviderType {
  return val === 'grok' || val === 'gemini' || val === 'local-openai'
}

export function hasSavedAIConfig(): boolean {
  try {
    const raw = localStorage.getItem(AI_CONFIG_STORAGE_KEY)
    if (!raw) return false
    const parsed = JSON.parse(raw) as Partial<AIConfig>
    if (!parsed || !isValidProvider(parsed.provider)) return false
    if (parsed.provider === 'local-openai') {
      return Boolean(parsed.baseUrl && parsed.baseUrl.trim().length > 0)
    }
    return Boolean(parsed.apiKey && parsed.apiKey.trim().length > 0)
  } catch {
    return false
  }
}

export function loadAIConfig(): AIConfig {
  try {
    const raw = localStorage.getItem(AI_CONFIG_STORAGE_KEY)
    if (!raw) return getDefaultAIConfig('grok')
    const parsed = JSON.parse(raw) as Partial<AIConfig>
    const provider: AIProviderType = isValidProvider(parsed.provider)
      ? parsed.provider
      : 'grok'
    const preset = PROVIDER_PRESETS[provider]
    return {
      provider,
      apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : '',
      baseUrl:
        typeof parsed.baseUrl === 'string' && parsed.baseUrl.trim().length > 0
          ? parsed.baseUrl.trim()
          : preset.defaultBaseUrl,
      model:
        typeof parsed.model === 'string' && parsed.model.trim().length > 0
          ? parsed.model.trim()
          : preset.defaultModel,
    }
  } catch {
    return getDefaultAIConfig('grok')
  }
}

export function saveAIConfig(config: AIConfig): AIConfig {
  const preset = PROVIDER_PRESETS[config.provider]
  const normalized: AIConfig = {
    provider: config.provider,
    apiKey: config.apiKey.trim(),
    baseUrl: config.baseUrl.trim() || preset.defaultBaseUrl,
    model: config.model.trim() || preset.defaultModel,
  }
  try {
    localStorage.setItem(AI_CONFIG_STORAGE_KEY, JSON.stringify(normalized))
  } catch {
    // Ignore WebView / private-browsing quota exceptions
  }
  return normalized
}

export function clearAIConfigKey(current?: AIConfig): AIConfig {
  const provider: AIProviderType = current?.provider ?? 'grok'
  const cleared: AIConfig = {
    provider,
    apiKey: '',
    baseUrl:
      provider === 'local-openai'
        ? PROVIDER_PRESETS['local-openai'].defaultBaseUrl
        : current?.baseUrl?.trim() || PROVIDER_PRESETS[provider].defaultBaseUrl,
    model: current?.model?.trim() || PROVIDER_PRESETS[provider].defaultModel,
  }
  try {
    localStorage.removeItem(AI_CONFIG_STORAGE_KEY)
  } catch {
    // Ignore storage removal errors
  }
  return cleared
}

export function isAIConfigured(config: AIConfig, localActivated = false): boolean {
  if (config.provider === 'local-openai') {
    return Boolean(config.baseUrl.trim().length > 0 && (localActivated || hasSavedAIConfig()))
  }
  return config.apiKey.trim().length > 0
}

function normalizeOpenAIChatEndpoint(rawBaseUrl: string): string {
  const trimmed = rawBaseUrl.trim().replace(/\/+$/, '')
  if (trimmed.endsWith('/chat/completions')) {
    return trimmed
  }
  try {
    const parsed = new URL(trimmed)
    if (!parsed.pathname || parsed.pathname === '/') {
      return `${trimmed}/v1/chat/completions`
    }
  } catch {
    // Fall back to direct suffix below if relative or non-standard URL
  }
  return `${trimmed}/chat/completions`
}

function cleanModelOutput(rawText: string): string {
  const withoutThink = rawText.replace(/<think>[\s\S]*?<\/think>/gi, '').trim()
  return withoutThink.length > 0 ? withoutThink : rawText.trim()
}

function buildSystemAndConversation(messages: ChatMessage[]): {
  systemText: string
  conversation: { role: 'user' | 'assistant'; content: string }[]
} {
  const extraSystemParts: string[] = []
  const conversation: { role: 'user' | 'assistant'; content: string }[] = []

  for (const msg of messages) {
    const text = msg.content.trim()
    if (!text) continue
    if (msg.role === 'system') {
      if (text !== ISA_SYSTEM_PROMPT) {
        extraSystemParts.push(text)
      }
    } else {
      conversation.push({ role: msg.role, content: text })
    }
  }

  const systemText =
    extraSystemParts.length > 0
      ? `${ISA_SYSTEM_PROMPT}\n\nSESSION MODE INSTRUCTIONS:\n${extraSystemParts.join('\n\n')}`
      : ISA_SYSTEM_PROMPT

  return { systemText, conversation }
}

function formatHttpError(
  status: number,
  bodyText: string,
  config: AIConfig
): string {
  const preset = PROVIDER_PRESETS[config.provider]
  let serverDetail = ''
  try {
    const parsed = JSON.parse(bodyText) as {
      error?: { message?: string; status?: string; code?: string | number } | string
      message?: string
    }
    if (typeof parsed?.error === 'string') {
      serverDetail = parsed.error
    } else if (parsed?.error?.message) {
      serverDetail = parsed.error.message
    } else if (parsed?.message) {
      serverDetail = parsed.message
    }
  } catch {
    serverDetail = bodyText.slice(0, 220).trim()
  }

  const lowerDetail = serverDetail.toLowerCase()
  const isInvalidKeyBody =
    lowerDetail.includes('api_key_invalid') ||
    lowerDetail.includes('api key not valid') ||
    lowerDetail.includes('invalid api key') ||
    lowerDetail.includes('incorrect api key')

  if (status === 401 || status === 403 || isInvalidKeyBody) {
    return `${preset.label} rejected the API key (HTTP ${status}). Verify your key in Provider & Key Setup has no extra spaces, has not been revoked, and has active API access.${serverDetail ? ` Details: ${serverDetail}` : ''}`
  }

  if (status === 404) {
    if (config.provider === 'local-openai') {
      return `Local endpoint or model '${config.model}' was not found (HTTP 404) at ${config.baseUrl}. Confirm the URL ends with /v1 and that '${config.model}' is pulled/loaded in Ollama or LM Studio.${serverDetail ? ` (${serverDetail})` : ''}`
    }
    return `${preset.label} returned HTTP 404 for model '${config.model}'. Check the model name and Base URL in Provider & Key Setup.${serverDetail ? ` (${serverDetail})` : ''}`
  }

  if (status === 429) {
    return `${preset.label} rate limit or quota reached (HTTP 429). Wait 15–30 seconds and retry, or switch to Local RTX 5070 Ti Tether in Provider Setup.${serverDetail ? ` (${serverDetail})` : ''}`
  }

  if (status >= 500) {
    if (config.provider === 'local-openai') {
      return `Local AI server returned HTTP ${status}. Check that Ollama or LM Studio finished loading '${config.model}' into GPU VRAM without out-of-memory errors.${serverDetail ? ` (${serverDetail})` : ''}`
    }
    return `${preset.label} service error (HTTP ${status}). Please retry in a moment.${serverDetail ? ` (${serverDetail})` : ''}`
  }

  return `${preset.label} request failed (HTTP ${status}).${serverDetail ? ` ${serverDetail}` : ''}`
}

function formatNetworkError(err: unknown, config: AIConfig, timeoutSec: number): Error {
  if (err instanceof DOMException && err.name === 'AbortError') {
    return err
  }
  if (err instanceof Error && err.name === 'AbortError') {
    return err
  }
  if (err instanceof Error && err.message.startsWith('__TIMEOUT__')) {
    const hint =
      config.provider === 'local-openai'
        ? ` Local 27B models can take 30–60s on the first prompt while loading weights into RTX 5070 Ti VRAM — try again once warmed up.`
        : ' Check your network connection or try a faster model.'
    return new Error(`AI Coach request timed out after ${timeoutSec}s.${hint}`)
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false && config.provider !== 'local-openai') {
    return new Error(
      'This device is currently offline. Use the Offline Readiness & Study Prescription below, or connect to Wi-Fi / Crook Tether.'
    )
  }

  if (config.provider === 'local-openai') {
    const isHttpsWeb =
      typeof window !== 'undefined' &&
      window.location.protocol === 'https:' &&
      window.location.hostname !== 'appassets.androidplatform.net' &&
      config.baseUrl.trim().startsWith('http://')

    if (isHttpsWeb) {
      return new Error(
        `Browser blocked cleartext HTTP request to ${config.baseUrl} from an HTTPS web page (Mixed Content / CORS). Use the native ArborCert Android APK for direct LAN/Tether HTTP access, or run locally / over HTTPS with CORS enabled (OLLAMA_ORIGINS="*" OLLAMA_HOST=0.0.0.0:11434 ollama serve).`
      )
    }

    return new Error(
      `Could not reach Local Tether host at ${config.baseUrl}. Verify: (1) Crook Tether / LAN link is active, (2) Ollama is bound to all interfaces with CORS (OLLAMA_HOST=0.0.0.0:11434 OLLAMA_ORIGINS="*" ollama serve) or LM Studio has "Serve on Local Network" + CORS enabled, and (3) the desktop firewall permits the port.`
    )
  }

  const preset = PROVIDER_PRESETS[config.provider]
  const rawMsg = err instanceof Error ? err.message : String(err)
  return new Error(
    `Network error reaching ${preset.label} (${config.baseUrl}). Check internet access, DNS/VPN settings, or CORS restrictions. (${rawMsg})`
  )
}

export async function sendArboristChat(
  messages: ChatMessage[],
  config: AIConfig,
  signal?: AbortSignal
): Promise<string> {
  const preset = PROVIDER_PRESETS[config.provider]
  const apiKey = config.apiKey.trim()
  const baseUrl = (config.baseUrl.trim() || preset.defaultBaseUrl).replace(/\/+$/, '')
  const model = config.model.trim() || preset.defaultModel

  if (preset.requiresApiKey && !apiKey) {
    throw new Error(
      `Missing ${preset.label} API key. Open "Provider & Key Setup" above and paste your ${preset.shortLabel} key, or switch to Local RTX 5070 Ti Tether.`
    )
  }

  if (!baseUrl) {
    throw new Error(
      `Missing Base URL for ${preset.label}. Enter a valid endpoint URL in Provider & Key Setup.`
    )
  }

  const { systemText, conversation } = buildSystemAndConversation(messages)
  if (conversation.length === 0) {
    throw new Error('Enter a question or select an Arborist Study Mode first.')
  }

  const timeoutMs = config.provider === 'local-openai' ? 90_000 : 45_000
  const timeoutSec = Math.round(timeoutMs / 1000)
  const controller = new AbortController()
  let timedOut = false

  const onCallerAbort = () => {
    controller.abort()
  }

  if (signal) {
    if (signal.aborted) {
      throw new DOMException('Request cancelled.', 'AbortError')
    }
    signal.addEventListener('abort', onCallerAbort, { once: true })
  }

  const timer = setTimeout(() => {
    timedOut = true
    controller.abort()
  }, timeoutMs)

  try {
    if (config.provider === 'gemini') {
      const cleanModel = model.replace(/^models\//, '')
      const endpoint = `${baseUrl}/models/${encodeURIComponent(cleanModel)}:generateContent?key=${encodeURIComponent(apiKey)}`

      // Ensure strict alternating user -> model turns required by Gemini generateContent
      const geminiContents: { role: 'user' | 'model'; parts: { text: string }[] }[] = []
      for (const turn of conversation) {
        const mappedRole: 'user' | 'model' = turn.role === 'assistant' ? 'model' : 'user'
        if (geminiContents.length === 0 && mappedRole === 'model') {
          geminiContents.push({
            role: 'user',
            parts: [{ text: 'Begin the arborist coaching session.' }],
          })
        }
        const prev = geminiContents[geminiContents.length - 1]
        if (prev && prev.role === mappedRole) {
          prev.parts.push({ text: turn.content })
        } else {
          geminiContents.push({
            role: mappedRole,
            parts: [{ text: turn.content }],
          })
        }
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemText }],
          },
          contents: geminiContents,
          generationConfig: {
            temperature: 0.35,
          },
        }),
        signal: controller.signal,
      })

      const rawBody = await res.text()
      if (!res.ok) {
        throw new Error(formatHttpError(res.status, rawBody, config))
      }

      const data = JSON.parse(rawBody) as {
        candidates?: {
          content?: { parts?: { text?: string; thought?: boolean }[] }
          finishReason?: string
        }[]
        promptFeedback?: { blockReason?: string }
      }

      if (data.promptFeedback?.blockReason) {
        throw new Error(
          `Gemini blocked the prompt (${data.promptFeedback.blockReason}). Rephrase your arborist question and try again.`
        )
      }

      const parts = data.candidates?.[0]?.content?.parts ?? []
      const visibleParts = parts.filter((p) => !p.thought && typeof p.text === 'string')
      const fallbackParts = parts.filter((p) => typeof p.text === 'string')
      const combined = (visibleParts.length > 0 ? visibleParts : fallbackParts)
        .map((p) => p.text ?? '')
        .join('\n')
        .trim()

      if (!combined) {
        const reason = data.candidates?.[0]?.finishReason ?? 'empty response'
        throw new Error(`Gemini returned no text (${reason}). Check your model name ('${cleanModel}') and retry.`)
      }

      return cleanModelOutput(combined)
    }

    // OpenAI-compatible path: 'grok' or 'local-openai'
    const endpoint = normalizeOpenAIChatEndpoint(baseUrl)
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }
    if (apiKey) {
      headers.Authorization = `Bearer ${apiKey}`
    }

    const payloadMessages = [
      { role: 'system', content: systemText },
      ...conversation.map((m) => ({ role: m.role, content: m.content })),
    ]

    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model,
        messages: payloadMessages,
        temperature: 0.35,
      }),
      signal: controller.signal,
    })

    const rawBody = await res.text()
    if (!res.ok) {
      throw new Error(formatHttpError(res.status, rawBody, config))
    }

    const data = JSON.parse(rawBody) as {
      choices?: {
        message?: { content?: string | null }
        text?: string
      }[]
    }

    const reply =
      data.choices?.[0]?.message?.content ??
      data.choices?.[0]?.text ??
      ''

    const cleaned = cleanModelOutput(reply)
    if (!cleaned) {
      throw new Error(
        `${preset.label} returned an empty response for model '${model}'. Verify the model is loaded and supports chat completions.`
      )
    }

    return cleaned
  } catch (err) {
    if (timedOut) {
      throw formatNetworkError(new Error('__TIMEOUT__'), config, timeoutSec)
    }
    if (signal?.aborted) {
      throw new DOMException('Request cancelled.', 'AbortError')
    }
    if (
      err instanceof Error &&
      (err.message.includes('HTTP ') ||
        err.message.startsWith('Missing ') ||
        err.message.startsWith('Gemini ') ||
        err.message.includes('returned an empty response'))
    ) {
      throw err
    }
    throw formatNetworkError(err, config, timeoutSec)
  } finally {
    clearTimeout(timer)
    if (signal) {
      signal.removeEventListener('abort', onCallerAbort)
    }
  }
}

export async function testAIConnection(
  config: AIConfig,
  signal?: AbortSignal
): Promise<{ latencyMs: number; preview: string }> {
  const start = performance.now()
  const reply = await sendArboristChat(
    [
      {
        role: 'system',
        content:
          'Connection check mode: respond in ONE concise sentence (under 22 words) confirming the ISA Arborist Coach link is ready and stating ANSI Z133 unqualified MAD up to 50 kV (10 ft).',
      },
      {
        role: 'user',
        content: 'Run connection check.',
      },
    ],
    config,
    signal
  )
  const latencyMs = Math.max(1, Math.round(performance.now() - start))
  return {
    latencyMs,
    preview: reply.slice(0, 180),
  }
}
