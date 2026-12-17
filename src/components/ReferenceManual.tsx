import React, { useMemo, useState } from 'react'
import {
  AlertTriangle,
  BookMarked,
  Bot,
  Bug,
  ClipboardList,
  FileText,
  Search,
  ShieldCheck,
  Trees,
  X,
} from 'lucide-react'
import { CHEAT_SHEETS } from '../data/cheatSheets'
import { DOMAINS, DOMAIN_MAP } from '../data/domains'
import { GLOSSARY_ENTRIES } from '../data/glossary'
import { PEST_DISORDER_PROFILES, SPECIES_PROFILES } from '../data/speciesGuide'
import type {
  AITutorSeed,
  DomainId,
  PestDisorderProfile,
} from '../types'
import { CheatSheetsView } from './CheatSheetsView'

interface ReferenceManualProps {
  onAskTutor?: (seed: AITutorSeed) => void
  onNavigateDomain?: (domainId: DomainId) => void
}

type ManualSection = 'species' | 'pests' | 'glossary' | 'cheatsheets'
type RegionFilter = 'all' | 'upstate-sc-southeast' | 'national-isa'
type SpeciesGroupFilter = 'all' | 'opposite' | 'alternate' | 'conifer'
type PestCategoryFilter = 'all' | PestDisorderProfile['category']

const PEST_CATEGORY_LABELS: Record<PestDisorderProfile['category'], string> = {
  'insect-borer': 'Borer',
  'insect-sucking': 'Sucking Insect',
  'insect-defoliator': 'Defoliator',
  'fungal-vascular': 'Vascular Wilt',
  'fungal-decay-foliar': 'Decay & Foliar Fungus',
  bacterial: 'Bacterial',
  abiotic: 'Abiotic Disorder',
}

const ANSI_A300_CLAUSES = [
  {
    clause: 'Clauses 1–4',
    legacy: 'General Provisions',
    topic: 'Scope, Definitions & Mandatory Language',
    spec: '"SHALL" denotes a mandatory ANSI A300 requirement; "SHOULD" denotes an advisory recommendation. Written objectives are required before work begins.',
  },
  {
    clause: 'Clause 5',
    legacy: 'Former Part 1',
    topic: 'Pruning',
    spec: 'Cut just outside BBR & Branch Collar; reduction lateral ≥ 1/3 removed stem diameter; ≤ 25% live crown per season; no topping, flush cuts, or lion’s tailing; live palm fronds kept ≥ 9 & 3 o’clock.',
  },
  {
    clause: 'Clause 6',
    legacy: 'Former Part 2',
    topic: 'Soil Management & Fertilization',
    spec: 'Base amendments on soil/foliar analysis; standard prescription 2–4 lb actual N / 1,000 ft² using ≥ 50% Water-Insoluble Nitrogen (WIN) slow-release sources; remediate compaction via air tillage/mulch.',
  },
  {
    clause: 'Clause 7',
    legacy: 'Former Part 3',
    topic: 'Supplemental Support Systems',
    spec: 'Install cables 2/3 of the distance from weak union to crown top; 1 cable per union (triangular for multi-stem); lag hooks only in sound wood < 8–10 in.; countersink bolts no deeper than bark; pair rigid brace rods with an upper cable.',
  },
  {
    clause: 'Clause 8',
    legacy: 'Former Part 4',
    topic: 'Lightning Protection Systems',
    spec: 'Copper air terminals near outer leader tips; down-conductor minimum 8-in. bend radius (never > 90° sharp bend); bond metal cables/pipes; drive 8-ft ground rod ≥ 10 ft outside trunk flare.',
  },
  {
    clause: 'Clause 9',
    legacy: 'Former Part 5',
    topic: 'Construction & Site Development',
    spec: 'Establish fenced Tree Protection Zone (TPZ ~ 0.5–1.5 ft per 1 in. DBH) BEFORE equipment mobilization; prohibit fill/parking inside TPZ; tunnel ≥ 2–3 ft beneath structural root plate instead of trenching.',
  },
  {
    clause: 'Clause 10',
    legacy: 'Former Part 6',
    topic: 'Planting & Transplanting',
    spec: 'Position uppermost structural root flare at or slightly above grade on undisturbed soil pedestal; dig saucer hole 2–3× ball width; cut away twine & upper wire basket/burlap; apply 2–4 in. mulch pulled clear of trunk; remove flexible stakes within 1 yr.',
  },
  {
    clause: 'Clause 11',
    legacy: 'Former Part 7',
    topic: 'Integrated Vegetation Management (IVM)',
    spec: 'Utility ROW wire-zone / border-zone strategy establishing stable low-growing shrub/forb communities that biologically suppress tall incompatible trees.',
  },
  {
    clause: 'Clause 12',
    legacy: 'Former Part 8',
    topic: 'Root Management',
    spec: 'Expose root collars and underground utilities with pneumatic air excavation; sever roots cleanly with sharp saws/pruners (never rip with excavator buckets) and irrigate immediately.',
  },
  {
    clause: 'Clause 13',
    legacy: 'Former Part 9',
    topic: 'Tree Risk Assessment (TRAQ)',
    spec: 'Define target, timeframe, and Level 1 (Limited Visual), Level 2 (360° Ground Basic), or Level 3 (Advanced Tomogram/Drill/Pull). Matrix 1 (Failure × Impact) → Matrix 2 (Combined × Consequences). Zero target = Low risk.',
  },
  {
    clause: 'Clause 14',
    legacy: 'Former Part 10',
    topic: 'Integrated Pest Management (IPM)',
    spec: 'Scout/monitor, confirm Sign vs. Symptom ID, evaluate against economic/aesthetic Action Thresholds, and prioritize cultural, mechanical, and biological controls before targeted low-impact pesticides.',
  },
  {
    clause: 'Clause 15',
    legacy: 'Consolidated Glossary',
    topic: 'Industry Definitions',
    spec: 'Authoritative consolidated definitions of arboricultural terms used across Clauses 1–14 (distinguishing ANSI A300 performance standards "what-to" from ISA BMPs "how-to" and site-specific contract specifications).',
  },
]

const ANSI_Z133_QUICKSHEET = [
  ['Non-Qualified MAD (≤ 50 kV)', '10 ft 0 in (3.05 m) minimum radial clearance — all tools, limbs & rigging'],
  ['Non-Qualified MAD (50.1–72.5 kV)', '11 ft 0 in (3.35 m) — adds 4 in. per 10 kV above 50 kV'],
  ['Qualified Line-Clearance (5.1–15 kV)', '2 ft 3 in (0.69 m) sea-level Table 3 + dielectric tools/training'],
  ['Climbing Line & Lanyard MBS', '5,400 lb (24.02 kN) minimum breaking strength; ≤ 7% elongation at 540 lb'],
  ['Carabiners & Snaps MBS', '5,000 lb (22.24 kN) major axis; self-closing & self-double-locking'],
  ['Chainsaw Aloft Rule', 'Two points of attachment (climbing line + lanyard) required before cutting'],
  ['Felling Geometry', 'Clear drop zone ≥ 2× tree height; Open-face notch 70°–90° ≤ 1/3 DBH; Hinge 80% W × 5–10% D; 45° retreat'],
  ['Aerial Rescue First Action', 'STOP & inspect for electrical contact/energized conductors before touching tree or climber'],
]

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

export const ReferenceManual: React.FC<ReferenceManualProps> = ({
  onAskTutor,
  onNavigateDomain,
}) => {
  const [section, setSection] = useState<ManualSection>('species')

  // Species Atlas filters
  const [speciesQuery, setSpeciesQuery] = useState('')
  const [speciesRegion, setSpeciesRegion] = useState<RegionFilter>('all')
  const [speciesGroup, setSpeciesGroup] = useState<SpeciesGroupFilter>('all')

  // Pests & Disorders filters
  const [pestQuery, setPestQuery] = useState('')
  const [pestCategory, setPestCategory] = useState<PestCategoryFilter>('all')
  const [pestScOnly, setPestScOnly] = useState(false)

  // Glossary filters
  const [glossaryQuery, setGlossaryQuery] = useState('')
  const [glossaryLetter, setGlossaryLetter] = useState<string>('ALL')
  const [glossaryDomain, setGlossaryDomain] = useState<DomainId | 'all'>('all')
  const [showAnsiSheet, setShowAnsiSheet] = useState<boolean>(true)

  const filteredSpecies = useMemo(() => {
    const q = speciesQuery.trim().toLowerCase()
    return SPECIES_PROFILES.filter((sp) => {
      if (speciesRegion !== 'all' && !sp.regions.includes(speciesRegion)) {
        return false
      }
      if (speciesGroup === 'opposite') {
        if (sp.group !== 'hardwood-opposite' && sp.arrangement !== 'Opposite') {
          return false
        }
      } else if (speciesGroup === 'alternate') {
        if (sp.group !== 'hardwood-alternate') return false
      } else if (speciesGroup === 'conifer') {
        if (
          sp.group !== 'conifer' &&
          sp.group !== 'gymnosperm-deciduous' &&
          sp.group !== 'palm-monocot'
        ) {
          return false
        }
      }
      if (!q) return true
      return (
        sp.commonName.toLowerCase().includes(q) ||
        sp.scientificName.toLowerCase().includes(q) ||
        sp.family.toLowerCase().includes(q) ||
        sp.leafTrait.toLowerCase().includes(q) ||
        sp.keyPestsAndExamNotes.toLowerCase().includes(q)
      )
    })
  }, [speciesQuery, speciesRegion, speciesGroup])

  const filteredPests = useMemo(() => {
    const q = pestQuery.trim().toLowerCase()
    return PEST_DISORDER_PROFILES.filter((p) => {
      if (pestCategory !== 'all' && p.category !== pestCategory) return false
      if (pestScOnly && !p.regions.includes('upstate-sc-southeast')) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.scientificOrAgent.toLowerCase().includes(q) ||
        p.hosts.toLowerCase().includes(q) ||
        p.diagnosticSigns.toLowerCase().includes(q) ||
        p.symptoms.toLowerCase().includes(q) ||
        p.managementExamRule.toLowerCase().includes(q)
      )
    })
  }, [pestQuery, pestCategory, pestScOnly])

  const availableLetters = useMemo(() => {
    const set = new Set<string>()
    for (const g of GLOSSARY_ENTRIES) {
      const ch = g.term.charAt(0).toUpperCase()
      if (ch >= 'A' && ch <= 'Z') set.add(ch)
    }
    return set
  }, [])

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase()
    return GLOSSARY_ENTRIES.filter((g) => {
      if (glossaryDomain !== 'all' && g.domainId !== glossaryDomain) return false
      if (
        glossaryLetter !== 'ALL' &&
        g.term.charAt(0).toUpperCase() !== glossaryLetter
      ) {
        return false
      }
      if (!q) return true
      return (
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q) ||
        (g.standardOrRef && g.standardOrRef.toLowerCase().includes(q))
      )
    })
  }, [glossaryQuery, glossaryLetter, glossaryDomain])

  return (
    <div className="space-y-6">
      {/* Masthead */}
      <header className="space-y-3.5">
        <div>
          <div className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
            BOTANICAL TAXONOMY · PATHOLOGY DIAGNOSTICS · ANSI A300-2023 &amp; Z133
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold flex items-center gap-2.5 mt-0.5">
            <BookMarked className="w-7 h-7 text-[#163828] dark:text-[#86EFAC]" />
            Arborist Technical Field Manual
          </h1>
          <p className="text-sm text-[#4A5950] dark:text-[#98ADA2] mt-1">
            National ISA core + Upstate South Carolina / Southeast field reference: {SPECIES_PROFILES.length} species profiles, {PEST_DISORDER_PROFILES.length} pest &amp; disorder diagnostics, and {GLOSSARY_ENTRIES.length} authoritative ISA glossary specifications.
          </p>
        </div>

        {/* 4 Primary Sub-View Tabs */}
        <div
          role="tablist"
          aria-label="Field Manual Sections"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 bg-[#FFFFFF] dark:bg-[#121D17] p-1.5 rounded-xl border border-[#D8D5CA] dark:border-[#1F3329]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={section === 'species'}
            onClick={() => setSection('species')}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold flex items-center justify-between gap-2 transition cursor-pointer ${
              section === 'species'
                ? 'bg-[#163828] text-white'
                : 'text-[#4A5950] dark:text-[#98ADA2] hover:bg-[#F4F2EC] dark:hover:bg-[#0C1310]'
            }`}
          >
            <span className="flex items-center gap-2">
              <Trees className="w-4 h-4" />
              Tree Species Atlas
            </span>
            <span className="font-mono-code tabular-nums opacity-85">
              {SPECIES_PROFILES.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={section === 'pests'}
            onClick={() => setSection('pests')}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold flex items-center justify-between gap-2 transition cursor-pointer ${
              section === 'pests'
                ? 'bg-[#163828] text-white'
                : 'text-[#4A5950] dark:text-[#98ADA2] hover:bg-[#F4F2EC] dark:hover:bg-[#0C1310]'
            }`}
          >
            <span className="flex items-center gap-2">
              <Bug className="w-4 h-4" />
              Pests &amp; Disorders Guide
            </span>
            <span className="font-mono-code tabular-nums opacity-85">
              {PEST_DISORDER_PROFILES.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={section === 'glossary'}
            onClick={() => setSection('glossary')}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold flex items-center justify-between gap-2 transition cursor-pointer ${
              section === 'glossary'
                ? 'bg-[#163828] text-white'
                : 'text-[#4A5950] dark:text-[#98ADA2] hover:bg-[#F4F2EC] dark:hover:bg-[#0C1310]'
            }`}
          >
            <span className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              ISA Glossary &amp; ANSI Clauses
            </span>
            <span className="font-mono-code tabular-nums opacity-85">
              {GLOSSARY_ENTRIES.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={section === 'cheatsheets'}
            onClick={() => setSection('cheatsheets')}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold flex items-center justify-between gap-2 transition cursor-pointer ${
              section === 'cheatsheets'
                ? 'bg-[#163828] text-white'
                : 'text-[#4A5950] dark:text-[#98ADA2] hover:bg-[#F4F2EC] dark:hover:bg-[#0C1310]'
            }`}
          >
            <span className="flex items-center gap-2">
              <ClipboardList className="w-4 h-4" />
              Cheat Sheets
            </span>
            <span className="font-mono-code tabular-nums opacity-85">
              {CHEAT_SHEETS.length}
            </span>
          </button>
        </div>
      </header>

      {/* =====================================================================
          SUB-VIEW 1: TREE SPECIES ATLAS
          ===================================================================== */}
      {section === 'species' && (
        <div className="space-y-5">
          {/* MADCapHorse Technical Mnemonic Callout */}
          <div className="rounded-xl bg-[#163828] text-[#E6EFE9] border border-[#0F291D] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs leading-relaxed">
              <span className="font-mono-code font-bold text-[#FCD34D] mr-2">
                OPPOSITE BRANCHING RULE (MADCapHorse):
              </span>
              <span>
                <strong>M</strong>aple (<em>Acer</em>) · <strong>A</strong>sh (<em>Fraxinus</em>) ·{' '}
                <strong>D</strong>ogwood (<em>Cornus</em> — excl. <em>C. alternifolia</em>) ·{' '}
                <strong>Cap</strong>rifoliaceae (Viburnum/Honeysuckle) ·{' '}
                <strong>Horse</strong>chestnut/Buckeye (<em>Aesculus</em>) — plus Catalpa (whorled/opposite). Most other temperate broadleaf genera are <strong>Alternate</strong>.
              </span>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-4 space-y-3">
            <div className="relative">
              <label htmlFor="species-search" className="sr-only">
                Search tree species by common name, Latin name, family, leaf trait, or exam notes
              </label>
              <Search className="w-4 h-4 text-[#4A5950] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="species-search"
                type="search"
                value={speciesQuery}
                onChange={(e) => setSpeciesQuery(e.target.value)}
                placeholder="Search species, Latin binomial (e.g., Quercus, Pinus, Acer), family, pH limit, or pest..."
                className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-sm"
              />
              {speciesQuery && (
                <button
                  type="button"
                  onClick={() => setSpeciesQuery('')}
                  aria-label="Clear species search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md hover:bg-[#E5E1D6] dark:hover:bg-[#1F3329] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Region Filter */}
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['all', 'All Regions'],
                    ['upstate-sc-southeast', 'Upstate SC & Southeast'],
                    ['national-isa', 'National ISA Core'],
                  ] as [RegionFilter, string][]
                ).map(([id, lbl]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={speciesRegion === id}
                    onClick={() => setSpeciesRegion(id)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                      speciesRegion === id
                        ? 'bg-[#163828] text-white border-[#163828]'
                        : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329] text-[#4A5950] dark:text-[#98ADA2]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              {/* Arrangement / Group Filter */}
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['all', 'All Taxa'],
                    ['opposite', 'Opposite (MADCapHorse)'],
                    ['alternate', 'Alternate Hardwoods'],
                    ['conifer', 'Conifers / Gymnosperms / Palms'],
                  ] as [SpeciesGroupFilter, string][]
                ).map(([id, lbl]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={speciesGroup === id}
                    onClick={() => setSpeciesGroup(id)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                      speciesGroup === id
                        ? 'bg-[#B45309] text-white border-[#B45309]'
                        : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329] text-[#4A5950] dark:text-[#98ADA2]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="text-xs font-mono-code tabular-nums text-[#4A5950] dark:text-[#98ADA2] px-1">
            Showing {filteredSpecies.length} of {SPECIES_PROFILES.length} tree species
          </div>

          {filteredSpecies.length === 0 ? (
            <div
              role="status"
              className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-8 text-center space-y-2"
            >
              <p className="font-bold text-sm">No species match your active filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSpeciesQuery('')
                  setSpeciesRegion('all')
                  setSpeciesGroup('all')
                }}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#163828] text-white text-xs font-bold cursor-pointer"
              >
                Reset Species Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredSpecies.map((sp) => {
                const isOpposite =
                  sp.arrangement === 'Opposite' || sp.arrangement === 'Whorled'
                return (
                  <article
                    key={sp.id}
                    className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 flex flex-col justify-between space-y-3.5"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#D8D5CA] dark:border-[#1F3329]">
                        <div>
                          <h2 className="font-display text-lg font-bold leading-snug">
                            {sp.commonName}
                          </h2>
                          <div className="text-xs text-[#4A5950] dark:text-[#98ADA2] mt-0.5">
                            <em className="font-serif italic text-[#14231B] dark:text-[#E6EFE9] font-medium">
                              {sp.scientificName}
                            </em>{' '}
                            · <span className="font-mono-code">{sp.family}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-mono-code font-bold ${
                              isOpposite
                                ? 'bg-[#B45309] text-white'
                                : 'bg-[#163828] text-white'
                            }`}
                          >
                            {sp.arrangement}
                          </span>
                          {sp.regions.includes('upstate-sc-southeast') && (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono-code font-bold bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-[#163828] dark:text-[#86EFAC]">
                              SC / SE
                            </span>
                          )}
                        </div>
                      </div>

                      <dl className="space-y-2.5 text-xs leading-relaxed">
                        <div>
                          <dt className="font-mono-code font-bold uppercase text-[10px] text-[#4A5950] dark:text-[#98ADA2]">
                            Leaf, Bud &amp; Twig ID
                          </dt>
                          <dd className="mt-0.5 text-[#14231B] dark:text-[#E6EFE9]">
                            {sp.leafTrait}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono-code font-bold uppercase text-[10px] text-[#4A5950] dark:text-[#98ADA2]">
                            Bark &amp; Fruit / Cone
                          </dt>
                          <dd className="mt-0.5 text-[#14231B] dark:text-[#E6EFE9]">
                            {sp.barkAndFruit}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono-code font-bold uppercase text-[10px] text-[#4A5950] dark:text-[#98ADA2]">
                            Site &amp; Soil / pH Tolerance
                          </dt>
                          <dd className="mt-0.5 text-[#14231B] dark:text-[#E6EFE9]">
                            {sp.siteAndSoil}
                          </dd>
                        </div>
                        <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
                          <dt className="font-mono-code font-bold uppercase text-[10px] text-[#B45309] dark:text-[#FCD34D]">
                            Pests &amp; ISA Exam Notes
                          </dt>
                          <dd className="mt-0.5 text-[#14231B] dark:text-[#E6EFE9]">
                            {sp.keyPestsAndExamNotes}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {onAskTutor && (
                      <div className="pt-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            onAskTutor({
                              title: `Species Drill: ${sp.commonName} (${sp.scientificName})`,
                              domainId: 'tree-id-selection',
                              prompt: `Quiz me with a realistic ISA Certified Arborist field identification and site-selection scenario involving ${sp.commonName} (${sp.scientificName}, ${sp.family}), testing its leaf arrangement (${sp.arrangement}), soil/pH tolerances, and key pest vulnerabilities.`,
                            })
                          }
                          className="min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F4F2EC] dark:bg-[#0C1310] hover:border-[#163828] border border-[#D8D5CA] dark:border-[#1F3329] text-xs font-bold cursor-pointer"
                        >
                          <Bot className="w-3.5 h-3.5 text-[#B45309]" />
                          Drill with AI Coach
                        </button>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          SUB-VIEW 2: PESTS & DISORDERS DIAGNOSTIC GUIDE
          ===================================================================== */}
      {section === 'pests' && (
        <div className="space-y-5">
          {/* Diagnostic Rule Banner: Sign vs Symptom */}
          <div className="rounded-xl bg-[#163828] text-[#E6EFE9] border border-[#0F291D] p-4 text-xs leading-relaxed">
            <span className="font-mono-code font-bold text-[#FCD34D] mr-2">
              ISA DIAGNOSTIC AXIOM:
            </span>
            <strong>SIGN</strong> = direct physical presence or byproduct of the causal agent (D-shaped exit hole, pitch tube, fungal conk, bacterial ooze, frass, honeydew) ·{' '}
            <strong>SYMPTOM</strong> = the tree’s physiological reaction to stress or infection (interveinal chlorosis, flagging, dieback, gummosis, witches’-broom).
          </div>

          {/* Search & Category Filter Bar */}
          <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-4 space-y-3">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <label htmlFor="pest-search" className="sr-only">
                  Search pests and disorders
                </label>
                <Search className="w-4 h-4 text-[#4A5950] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="pest-search"
                  type="search"
                  value={pestQuery}
                  onChange={(e) => setPestQuery(e.target.value)}
                  placeholder="Search pest, pathogen, host tree, sign (e.g., D-shaped hole, S-gallery, pitch tube)..."
                  className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-sm"
                />
                {pestQuery && (
                  <button
                    type="button"
                    onClick={() => setPestQuery('')}
                    aria-label="Clear pest search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                aria-pressed={pestScOnly}
                onClick={() => setPestScOnly((v) => !v)}
                className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-bold border transition cursor-pointer shrink-0 ${
                  pestScOnly
                    ? 'bg-[#B45309] text-white border-[#B45309]'
                    : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
                }`}
              >
                Upstate SC &amp; Southeast Priority
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', 'All Agents'],
                  ['insect-borer', 'Borers'],
                  ['insect-sucking', 'Sucking Insects'],
                  ['insect-defoliator', 'Defoliators'],
                  ['fungal-vascular', 'Vascular Wilts'],
                  ['fungal-decay-foliar', 'Decay & Foliar'],
                  ['bacterial', 'Bacterial'],
                  ['abiotic', 'Abiotic'],
                ] as [PestCategoryFilter, string][]
              ).map(([cat, lbl]) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={pestCategory === cat}
                  onClick={() => setPestCategory(cat)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                    pestCategory === cat
                      ? 'bg-[#163828] text-white border-[#163828]'
                      : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329] text-[#4A5950] dark:text-[#98ADA2]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="text-xs font-mono-code tabular-nums text-[#4A5950] dark:text-[#98ADA2] px-1">
            Showing {filteredPests.length} of {PEST_DISORDER_PROFILES.length} diagnostic profiles
          </div>

          {filteredPests.length === 0 ? (
            <div
              role="status"
              className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-8 text-center space-y-2"
            >
              <p className="font-bold text-sm">No pests or disorders match your filter.</p>
              <button
                type="button"
                onClick={() => {
                  setPestQuery('')
                  setPestCategory('all')
                  setPestScOnly(false)
                }}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#163828] text-white text-xs font-bold cursor-pointer"
              >
                Reset Pest Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPests.map((p) => (
                <article
                  key={p.id}
                  className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#D8D5CA] dark:border-[#1F3329]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-lg font-bold">{p.name}</h2>
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-mono-code font-bold bg-[#163828] text-white">
                          {PEST_CATEGORY_LABELS[p.category]}
                        </span>
                        {p.regions.includes('upstate-sc-southeast') && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono-code font-bold bg-[#B45309]/15 text-[#B45309] dark:text-[#FCD34D]">
                            UPSTATE SC / SE
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[#4A5950] dark:text-[#98ADA2] mt-1">
                        <em className="italic text-[#14231B] dark:text-[#E6EFE9]">
                          {p.scientificOrAgent}
                        </em>{' '}
                        · <strong>Primary Hosts:</strong> {p.hosts}
                      </div>
                    </div>

                    {onAskTutor && (
                      <button
                        type="button"
                        onClick={() =>
                          onAskTutor({
                            title: `PHC Diagnosis: ${p.name}`,
                            domainId: 'diagnosis-treatment',
                            prompt: `Give me an ISA Certified Arborist field diagnosis question testing how to distinguish ${p.name} (${p.scientificOrAgent}) signs vs. symptoms and its official ANSI A300 Clause 14 / PHC management rule.`,
                          })
                        }
                        className="min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-xs font-bold cursor-pointer"
                      >
                        <Bot className="w-3.5 h-3.5 text-[#B45309]" />
                        Scenario Drill
                      </button>
                    )}
                  </div>

                  {/* 3 Separated Diagnostic Columns: Signs vs Symptoms vs PHC/Exam Rule */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">
                    <div className="p-3.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] space-y-1">
                      <div className="font-mono-code font-bold uppercase text-[10px] text-[#163828] dark:text-[#86EFAC] flex items-center gap-1.5">
                        <Search className="w-3.5 h-3.5" />
                        1. Diagnostic Signs (Physical Evidence)
                      </div>
                      <p className="text-[#14231B] dark:text-[#E6EFE9]">{p.diagnosticSigns}</p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] space-y-1">
                      <div className="font-mono-code font-bold uppercase text-[10px] text-[#991B1B] dark:text-[#FCA5A5] flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        2. Tree Symptoms (Host Response)
                      </div>
                      <p className="text-[#14231B] dark:text-[#E6EFE9]">{p.symptoms}</p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#163828]/8 dark:bg-[#1F3329]/50 border border-[#163828]/35 dark:border-[#2C5642] space-y-1">
                      <div className="font-mono-code font-bold uppercase text-[10px] text-[#B45309] dark:text-[#FCD34D] flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        3. PHC &amp; Official ISA Exam Rule
                      </div>
                      <p className="text-[#14231B] dark:text-[#E6EFE9] font-medium">
                        {p.managementExamRule}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          SUB-VIEW 3: A-Z ISA GLOSSARY & ANSI MASTER QUICK-SHEET
          ===================================================================== */}
      {section === 'glossary' && (
        <div className="space-y-5">
          {/* Collapsible ANSI A300 (2023 Clauses 1-15) & ANSI Z133 Master Quick-Sheet */}
          <section className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] overflow-hidden">
            <div className="p-4 bg-[#163828] text-white flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[10px] font-mono-code font-bold uppercase tracking-wider text-[#FCD34D]">
                  CONSOLIDATED STANDARDS REFERENCE
                </div>
                <h2 className="font-display text-base sm:text-lg font-bold">
                  ANSI A300 (2023 Clauses 1–15) &amp; ANSI Z133 Master Quick-Sheet
                </h2>
              </div>
              <button
                type="button"
                aria-expanded={showAnsiSheet}
                onClick={() => setShowAnsiSheet((s) => !s)}
                className="min-h-[36px] px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
              >
                {showAnsiSheet ? 'Collapse Quick-Sheet' : 'Expand Quick-Sheet'}
              </button>
            </div>

            {showAnsiSheet && (
              <div className="p-4 sm:p-5 space-y-5">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-[#F4F2EC] dark:bg-[#0C1310] text-left">
                        <th className="p-2.5 border border-[#D8D5CA] dark:border-[#1F3329] whitespace-nowrap">
                          2023 Clause
                        </th>
                        <th className="p-2.5 border border-[#D8D5CA] dark:border-[#1F3329] whitespace-nowrap">
                          Legacy Part
                        </th>
                        <th className="p-2.5 border border-[#D8D5CA] dark:border-[#1F3329]">
                          Scope
                        </th>
                        <th className="p-2.5 border border-[#D8D5CA] dark:border-[#1F3329]">
                          Core ISA Exam Specification
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {ANSI_A300_CLAUSES.map((row) => (
                        <tr key={row.clause}>
                          <td className="p-2.5 border border-[#D8D5CA] dark:border-[#1F3329] font-mono-code font-bold text-[#163828] dark:text-[#86EFAC] whitespace-nowrap">
                            {row.clause}
                          </td>
                          <td className="p-2.5 border border-[#D8D5CA] dark:border-[#1F3329] font-mono-code text-[#4A5950] dark:text-[#98ADA2] whitespace-nowrap">
                            {row.legacy}
                          </td>
                          <td className="p-2.5 border border-[#D8D5CA] dark:border-[#1F3329] font-bold">
                            {row.topic}
                          </td>
                          <td className="p-2.5 border border-[#D8D5CA] dark:border-[#1F3329] text-[#4A5950] dark:text-[#98ADA2] leading-relaxed">
                            {row.spec}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Compact ANSI Z133 Safety Numbers Strip */}
                <div className="space-y-2">
                  <h3 className="text-xs font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
                    ANSI Z133 Safety Standard — Non-Negotiable Exam Numbers
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                    {ANSI_Z133_QUICKSHEET.map(([label, val]) => (
                      <div
                        key={label}
                        className="p-2.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]"
                      >
                        <div className="font-bold text-[#14231B] dark:text-[#E6EFE9]">
                          {label}
                        </div>
                        <div className="font-mono-code tabular-nums text-[#163828] dark:text-[#86EFAC] mt-0.5">
                          {val}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Glossary Search + Domain + Letter Index */}
          <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <div className="sm:col-span-8 relative">
                <label htmlFor="glossary-search" className="sr-only">
                  Search ISA glossary terms and definitions
                </label>
                <Search className="w-4 h-4 text-[#4A5950] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="glossary-search"
                  type="search"
                  value={glossaryQuery}
                  onChange={(e) => setGlossaryQuery(e.target.value)}
                  placeholder="Search glossary terms, definitions, or ANSI clauses..."
                  className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-sm"
                />
                {glossaryQuery && (
                  <button
                    type="button"
                    onClick={() => setGlossaryQuery('')}
                    aria-label="Clear glossary search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="sm:col-span-4">
                <label htmlFor="glossary-domain-filter" className="sr-only">
                  Filter glossary by domain
                </label>
                <select
                  id="glossary-domain-filter"
                  value={glossaryDomain}
                  onChange={(e) =>
                    setGlossaryDomain(e.target.value as DomainId | 'all')
                  }
                  className="w-full min-h-[44px] rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] px-3 py-2 text-xs font-semibold"
                >
                  <option value="all">All 10 ISA Domains</option>
                  {DOMAINS.map((d) => (
                    <option key={d.id} value={d.id}>
                      D{d.number} · {d.shortName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* A-Z Index Rail */}
            <div className="flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setGlossaryLetter('ALL')}
                className={`min-h-[32px] px-2.5 rounded-md text-xs font-mono-code font-bold border cursor-pointer ${
                  glossaryLetter === 'ALL'
                    ? 'bg-[#163828] text-white border-[#163828]'
                    : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
                }`}
              >
                ALL
              </button>
              {ALPHABET.map((letter) => {
                const hasEntries = availableLetters.has(letter)
                const active = glossaryLetter === letter
                return (
                  <button
                    key={letter}
                    type="button"
                    disabled={!hasEntries}
                    onClick={() => setGlossaryLetter(letter)}
                    className={`min-w-[30px] min-h-[32px] px-1.5 rounded-md text-xs font-mono-code font-bold border transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                      active
                        ? 'bg-[#B45309] text-white border-[#B45309]'
                        : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
                    }`}
                  >
                    {letter}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="text-xs font-mono-code tabular-nums text-[#4A5950] dark:text-[#98ADA2] px-1">
            Showing {filteredGlossary.length} of {GLOSSARY_ENTRIES.length} glossary definitions
          </div>

          {filteredGlossary.length === 0 ? (
            <div
              role="status"
              className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-8 text-center space-y-2"
            >
              <p className="font-bold text-sm">No glossary terms match your active filter.</p>
              <button
                type="button"
                onClick={() => {
                  setGlossaryQuery('')
                  setGlossaryLetter('ALL')
                  setGlossaryDomain('all')
                }}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#163828] text-white text-xs font-bold cursor-pointer"
              >
                Reset Glossary Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredGlossary.map((entry) => {
                const dom = DOMAIN_MAP[entry.domainId]
                return (
                  <div
                    key={entry.term}
                    className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="font-display font-bold text-base text-[#14231B] dark:text-[#E6EFE9]">
                        {entry.term}
                      </h3>
                      <div className="flex items-center gap-1.5">
                        {onNavigateDomain && dom ? (
                          <button
                            type="button"
                            onClick={() => onNavigateDomain(entry.domainId)}
                            className="px-2 py-0.5 rounded-md text-[10px] font-mono-code font-bold bg-[#163828]/10 dark:bg-[#1F3329] text-[#163828] dark:text-[#86EFAC] hover:underline cursor-pointer"
                          >
                            D{dom.number} · {dom.shortName}
                          </button>
                        ) : (
                          dom && (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono-code font-bold bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-[#163828] dark:text-[#86EFAC]">
                              D{dom.number} · {dom.shortName}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-[#4A5950] dark:text-[#98ADA2]">
                      {entry.definition}
                    </p>

                    {entry.standardOrRef && (
                      <div className="text-[11px] font-mono-code text-[#B45309] dark:text-[#FCD34D] pt-1">
                        Ref: {entry.standardOrRef}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          SUB-VIEW 4: INSTANT HIGH-YIELD EXAM CHEAT SHEETS
          ===================================================================== */}
      {section === 'cheatsheets' && (
        <CheatSheetsView
          onAskTutor={onAskTutor}
          onNavigateDomain={onNavigateDomain}
        />
      )}
    </div>
  )
}
