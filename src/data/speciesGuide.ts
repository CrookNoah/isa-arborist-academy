import type { PestDisorderProfile, TreeSpeciesProfile } from '../types'

export const SPECIES_PROFILES: TreeSpeciesProfile[] = [
  {
    id: 'quercus-alba',
    commonName: 'White Oak',
    scientificName: 'Quercus alba',
    family: 'Fagaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, 5–9 rounded finger-like lobes WITHOUT bristle tips; deep-to-moderate sinuses, pale glaucous underside, wine-red autumn color; marcescent juvenile leaves often persist through winter.',
    barkAndFruit:
      'Light ashy-gray bark breaking into scaly plates and blocky ridges; oblong 3/4-in. acorn with warty bowl-shaped cup maturing in a SINGLE growing season and germinating in autumn.',
    siteAndSoil:
      'Prefers deep, well-drained, slightly acidic loams (pH 5.0–6.8); moderately drought-tolerant once established; highly sensitive to soil compaction and grade fills over root zones.',
    keyPestsAndExamNotes:
      'White Oak group benchmark: tyloses plug springwood vessels readily, slowing Oak Wilt (Bretziella fagacearum) progression compared to red oaks. Susceptible to two-lined chestnut borer under construction stress and Armillaria after root injury.'
  },
  {
    id: 'quercus-rubra',
    commonName: 'Northern Red Oak',
    scientificName: 'Quercus rubra',
    family: 'Fagaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, 7–11 bristle-tipped (mucronate) lobes extending halfway to the midrib; dull dark-green upper surface turning russet-red in fall; clustered terminal buds are smooth reddish-brown.',
    barkAndFruit:
      'Dark gray-black bark with characteristic flat, silvery-gray "ski-track" ridges separated by shallow dark furrows; large barrel-shaped acorn in a shallow saucer-like beret cup maturing over TWO seasons.',
    siteAndSoil:
      'Fastest-growing upland red oak on moist, well-drained acidic-to-neutral loams (pH 5.0–6.8); cleaner high-pH tolerance than Pin Oak; transplants more easily than White Oak.',
    keyPestsAndExamNotes:
      'Red Oak group: bristle-tipped lobes + 2-year acorns = rapid fatal susceptibility to Oak Wilt (often dead within 4–8 weeks; never prune during spring/early-summer nitidulid vector flight) and Bacterial Leaf Scorch (Xylella fastidiosa).'
  },
  {
    id: 'quercus-palustris',
    commonName: 'Pin Oak',
    scientificName: 'Quercus palustris',
    family: 'Fagaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, 5–7 deep U-shaped sinuses separating narrow bristle-tipped lobes almost to the midrib; glossy green turning bronze-scarlet; strongly marcescent brown foliage held on lower branches all winter.',
    barkAndFruit:
      'Smooth grayish-brown bark for decades before shallow ridges form; tiny 1/2-in. hemispherical acorns in thin saucer cups (2-year maturation). Distinct three-tier branch habit: ascending upper, horizontal middle, drooping lower limbs.',
    siteAndSoil:
      'Bottomland native tolerant of seasonal flooding and heavy wet clays, yet strictly requires acidic soil (pH 5.0–6.5); fibrous shallow root system transplants readily.',
    keyPestsAndExamNotes:
      'Classic ISA exam poster child for alkaline-soil Iron Chlorosis (interveinal yellowing with green veins on YOUNGER upper foliage at pH > 7.0), Bacterial Leaf Scorch, horned/gouty oak galls, and lower-limb clearance conflicts.'
  },
  {
    id: 'quercus-phellos',
    commonName: 'Willow Oak',
    scientificName: 'Quercus phellos',
    family: 'Fagaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, unlobed, linear-lanceolate willow-like leaf (2–5 in. long) tipped with a single diagnostic terminal bristle confirming Red Oak subgenus membership; fine-textured golden-yellow autumn canopy.',
    barkAndFruit:
      'Smooth steel-gray juvenile bark maturing into dark rough irregular ridges; small 1/2-in. striped subglobose acorns in shallow greenish-brown saucer cups taking 2 years to mature.',
    siteAndSoil:
      'Signature Upstate SC and Piedmont street/campus tree thriving in heavy red clays, urban heat islands, and poorly drained flats; prefers acidic soils (pH 4.5–6.5).',
    keyPestsAndExamNotes:
      'Develops Iron/Manganese Chlorosis in limed turf or concrete street tree pits (pH > 7.0). Susceptible to Oak Wilt, Bacterial Leaf Scorch, spider mites in hot dry summers, and Inonotus dryadeus butt rot on veteran urban specimens.'
  },
  {
    id: 'quercus-falcata',
    commonName: 'Southern Red Oak',
    scientificName: 'Quercus falcata',
    family: 'Fagaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, dimorphic bristle-tipped leaves: either 3-lobed bell-shaped ("turkey-foot") at base or deeply 5–7 falcate (scythe-curved) lobes with a distinctive rounded U-shaped base and rusty-pubescent underside.',
    barkAndFruit:
      'Dark brown-black rough furrowed bark with orange-tan inner bark slash; 1/2-in. rounded orange-brown acorn enclosed 1/3 by a thin scaly goblet cup (2-year red oak cycle).',
    siteAndSoil:
      'Dominant upland Piedmont and Upstate SC oak adapted to dry, infertile, acidic red clay ridges and sandy loams (pH 4.5–6.5); poor tolerance of wet, flooded soils.',
    keyPestsAndExamNotes:
      'High susceptibility to Oak Wilt, Hypoxylon (Biscogniauxia) canker following severe drought or construction root severance, and Bacterial Leaf Scorch. Verify root flare protection during Piedmont grading.'
  },
  {
    id: 'quercus-virginiana',
    commonName: 'Southern Live Oak',
    scientificName: 'Quercus virginiana',
    family: 'Fagaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, evergreen to semi-evergreen leathery oblong-elliptic leaf (2–5 in.) with revolute (rolled-under) entire margins, glossy dark green top, pale whitish-pubescent underside; drops old leaves as spring flush emerges.',
    barkAndFruit:
      'Dark reddish-brown, deeply furrowed blocky bark on massive wide-spreading decurrent limbs; dark shiny elongated acorns in long-stalked turbinate cups (1-year White Oak lineage affinity).',
    siteAndSoil:
      'Coastal plain native hardy into warm Piedmont microclimates (USDA Zones 8–10); tolerates salt spray, hurricane winds, sandy or clay loams, and mild alkalinity (pH 5.5–7.5).',
    keyPestsAndExamNotes:
      'High wind-throw resistance due to low center of gravity, reaction wood, and wide root plate. Vulnerable to Oak Wilt in Texas/Southeast via interconnected clonal root grafts requiring 4–5 ft trenching.'
  },
  {
    id: 'quercus-stellata',
    commonName: 'Post Oak',
    scientificName: 'Quercus stellata',
    family: 'Fagaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, thick leathery cruciform (Maltese-cross shaped) leaf with two broad squarish perpendicular middle lobes, rounded bristle-free tips, and stellate-pubescent rough texture.',
    barkAndFruit:
      'Ashy gray-brown blocky, scaly ridges resembling White Oak; small 1/2–3/4 in. oval acorn enclosed 1/3–1/2 in a bowl-shaped scaly cup maturing in 1 growing season.',
    siteAndSoil:
      'Extremely drought-hardy upland oak of dry rocky ridges, hardpan clays, and poor sandy soils (pH 4.8–6.8) across Upstate SC and central/eastern US.',
    keyPestsAndExamNotes:
      'Notoriously intolerant of construction root compaction, trenching, irrigation overwatering, or soil fill—often declines 3–7 years post-development with Hypoxylon canker and Armillaria root rot.'
  },
  {
    id: 'quercus-montana',
    commonName: 'Chestnut Oak',
    scientificName: 'Quercus montana',
    family: 'Fagaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, obovate leaf (4–8 in.) with 10–16 uniform, rounded crenate teeth (no bristles—White Oak group), yellow-green shiny upper blade, stout yellow midrib and petiole.',
    barkAndFruit:
      'Very thick, deeply V-furrowed dark gray-brown corky ridges rich in tannins (fire-resistant); large 1–1.5 in. glossy chestnut-brown acorn with thin warty cup separating from nut at maturity (1-year cycle).',
    siteAndSoil:
      'Appalachian and Upstate SC Blue Ridge escarpment ridge specialist thriving on dry, steep, rocky acidic soils (pH 4.5–6.5); unexpectedly adaptable as a drought-tough urban street tree.',
    keyPestsAndExamNotes:
      'Member of the White Oak group despite unlobed crenate margins; vulnerable to spongy moth defoliation on dry ridges combined with secondary two-lined chestnut borer (Agrilus bilineatus).'
  },
  {
    id: 'liriodendron-tulipifera',
    commonName: 'Tulip Poplar / Yellow-Poplar',
    scientificName: 'Liriodendron tulipifera',
    family: 'Magnoliaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, unmistakable 4-lobed leaf with a notched/truncate ("cat-face" or tulip-silhouette) apex, smooth margins, long slender petiole, bright golden-yellow autumn color, and flat "duck-bill" valvate terminal buds.',
    barkAndFruit:
      'Tall, straight excurrent trunk with light gray bark and whitish diamond-shaped interlaced fissures; greenish-yellow/orange tulip-like spring flowers yield upright cone-like aggregates of winged samaras.',
    siteAndSoil:
      'Requires deep, moist, well-drained cove or piedmont loams (pH 5.0–6.8); tall canopy giant intolerant of prolonged drought, small street cutouts, or severe soil compaction.',
    keyPestsAndExamNotes:
      'Not a true poplar (Magnolia family). Drops yellow interior leaves rapidly during summer drought (physiological abscission response). Prone to Tuliptree Scale (Toumeyella liriodendri — giant soft scale producing heavy honeydew/sooty mold) and brittle wood storm breakage.'
  },
  {
    id: 'acer-rubrum',
    commonName: 'Red Maple',
    scientificName: 'Acer rubrum',
    family: 'Sapindaceae',
    group: 'hardwood-opposite',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Opposite',
    leafTrait:
      'Simple, opposite, 3–5 palmate lobes separated by shallow V-shaped toothed sinuses (contrast Sugar Maple smooth U-sinuses), red petioles, silvery underside, brilliant scarlet-orange autumn foliage.',
    barkAndFruit:
      'Smooth silvery-gray "elephant-hide" juvenile bark breaking into dark flaky elongated plates with age; clustered red winter buds, early-spring red flowers, and paired V-winged samaras maturing in late spring.',
    siteAndSoil:
      'Wide ecological amplitude ("swamp to ridge") across eastern North America and Upstate SC; prefers acidic moist soils (pH 4.8–6.5) with shallow fibrous roots.',
    keyPestsAndExamNotes:
      'MADCapHorse opposite ID anchor. Very thin bark suffers sunscald and string-trimmer basal wounds; poor CODIT compartmentalizer; suffers Manganese Chlorosis above pH 7.0, Gloomy Scale in hot parking lots, Verticillium Wilt, and codominant V-crotches with included bark.'
  },
  {
    id: 'acer-saccharum',
    commonName: 'Sugar Maple',
    scientificName: 'Acer saccharum',
    family: 'Sapindaceae',
    group: 'hardwood-opposite',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Opposite',
    leafTrait:
      'Simple, opposite, 5 palmate lobes with smooth, untoothed U-shaped sinuses and sparse pointed lobe tips; sharp, brown, conical imbricate terminal buds (contrast blunt red buds on Red Maple).',
    barkAndFruit:
      'Gray-brown furrowed bark forming thick vertical plates curling outward along one vertical edge; horseshoe-shaped paired samaras maturing in autumn (not spring).',
    siteAndSoil:
      'Cool, deep, fertile, well-drained loams (pH 5.5–7.3); highly intolerant of road de-icing salt, heat islands, soil compaction, poor drainage, and Upstate SC parking-lot heat stress.',
    keyPestsAndExamNotes:
      'Susceptible to Asian Longhorned Beetle, Verticillium Wilt, stem-girdling roots from deep planting, and urban maple decline (scorch + twig dieback from heat/salt/compaction).'
  },
  {
    id: 'acer-freemanii',
    commonName: 'Freeman Maple',
    scientificName: 'Acer × freemanii',
    family: 'Sapindaceae',
    group: 'hardwood-opposite',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Opposite',
    leafTrait:
      'Simple, opposite, deeply incised 5-lobed palmate leaf intermediate between Red Maple (A. rubrum) and Silver Maple (A. saccharinum) parents; silvery underside and vivid orange-red fall foliage (e.g., \'Jeffersred\' Autumn Blaze).',
    barkAndFruit:
      'Smooth light-gray bark on young stems maturing to flaky dark gray ridges; mostly seedless or sparse spring samaras depending on cultivar clone.',
    siteAndSoil:
      'Vigorous growth across clay and urban soils, tolerating slightly higher pH than pure Red Maple while retaining strong moisture/drought adaptability.',
    keyPestsAndExamNotes:
      'High-yield structural pruning exam species: develops aggressive upright codominant stems with severe included bark unless subordinated early via ANSI A300 structural pruning; prone to stem-girdling roots, Gloomy Scale, and bacterial wetwood.'
  },
  {
    id: 'acer-negundo',
    commonName: 'Boxelder',
    scientificName: 'Acer negundo',
    family: 'Sapindaceae',
    group: 'hardwood-opposite',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Opposite',
    leafTrait:
      'Pinnately compound, OPPOSITE leaf with 3–5 (occasionally 7) coarsely lobed leaflets—often misidentified as Poison Ivy (alternate!) or Ash (5–9 more uniform leaflets); green twigs with glaucous purple-white bloom.',
    barkAndFruit:
      'Pale gray-brown shallowly ridged bark often bearing epicormic sprouts and burls; dioecious trees with V-shaped paired samaras hanging in drooping racemes through winter on females.',
    siteAndSoil:
      'Floodplain and disturbed-edge pioneer tolerating wet clays, drought, alkaline or acidic soils, and urban neglect.',
    keyPestsAndExamNotes:
      'Classic ISA Tree ID trap: the ONLY common native maple with pinnately compound opposite leaves! Weak wood, short-lived, hosts Boxelder Bugs (Boisea trivittata — nuisance seed feeder, no structural harm) and Asian Longhorned Beetle.'
  },
  {
    id: 'liquidambar-styraciflua',
    commonName: 'American Sweetgum',
    scientificName: 'Liquidambar styraciflua',
    family: 'Altingiaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, alternate, star-shaped leaf with 5–7 finely serrate pointed palmate lobes that emit a resinous fragrance when crushed; spectacular yellow-orange-purple-crimson fall mosaic.',
    barkAndFruit:
      'Grayish-brown deeply furrowed bark and twigs often bearing prominent corky wings; unmistakable 1–1.5 in. woody spiny spherical syncarp ("gumball" capsule aggregate) persisting into winter (\'Rotundiloba\' is fruitless).',
    siteAndSoil:
      'Ubiquitous Southeast and Upstate SC bottomland-to-upland native thriving in moist acidic clays and loams (pH 5.0–6.8); fleshy tap/lateral roots recover slowly if dug outside early spring.',
    keyPestsAndExamNotes:
      'Excurrent juvenile form broadening with age. Sidewalk-heaving shallow surface roots and hard spiny fruit litter create slip hazards near hardscapes; susceptible to Bacterial Leaf Scorch and sweetgum webworm.'
  },
  {
    id: 'pinus-taeda',
    commonName: 'Loblolly Pine',
    scientificName: 'Pinus taeda',
    family: 'Pinaceae',
    group: 'conifer',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Fascicle / Needle',
    leafTrait:
      'Evergreen yellowish-green needles 6–9 in. long bundled in fascicles of 3 (rarely 2), slender, slightly twisted, persisting 2–3 years.',
    barkAndFruit:
      'Thick reddish-brown scaly puzzle-piece plates separated by dark furrows; sessile (stalkless) 3–6 in. ovoid cones armed with sharp stout triangular prickles on cone scales.',
    siteAndSoil:
      'Dominant commercial and urban-edge pine of Upstate SC and the Southeast; thrives on acidic Piedmont red clays and coastal sandy loams (pH 4.5–6.5), moderately tolerant of poor drainage.',
    keyPestsAndExamNotes:
      'Primary host of Southern Pine Beetle (Dendroctonus frontalis — popcorn pitch tubes + S-galleries + blue-stain fungus), Ips engraver beetles during drought, fusiform rust (Cronartium quercuum f. sp. fusiforme stem galls with oaks as alternate host), and Heterobasidion root disease.'
  },
  {
    id: 'pinus-strobus',
    commonName: 'Eastern White Pine',
    scientificName: 'Pinus strobus',
    family: 'Pinaceae',
    group: 'conifer',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Fascicle / Needle',
    leafTrait:
      'Soft, flexible, bluish-green needles 3–5 in. long with white stomatal lines, bundled strictly in fascicles of 5 ("W-H-I-T-E" = 5 letters = 5 needles!).',
    barkAndFruit:
      'Smooth greenish-gray bark on young stems with whorled annual branch tiers (1 whorl per year in northern/mountain climates), maturing to dark fissured rectangular blocks; 4–8 in. slender stalked resinous cones WITHOUT prickles.',
    siteAndSoil:
      'Native to northern US and Upstate SC Blue Ridge foothills; requires cool, moist, well-drained acidic sandy loams (pH 5.0–6.5); strictly intolerant of road salt spray, ozone/SO2 pollution, alkaline soils, and heavy wet clay.',
    keyPestsAndExamNotes:
      'Prone to White Pine Weevil (Pissodes strobi killing terminal leader into shepherd\'s crook), White Pine Blister Rust (Cronartium ribicola — Ribes alternate host), White Pine Decline in compacted clay, and ice-storm limb failure.'
  },
  {
    id: 'pinus-echinata',
    commonName: 'Shortleaf Pine',
    scientificName: 'Pinus echinata',
    family: 'Pinaceae',
    group: 'conifer',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Fascicle / Needle',
    leafTrait:
      'Slender, flexible dark blue-green needles 3–5 in. long in mixed fascicles of 2 AND 3 on the same shoot.',
    barkAndFruit:
      'Reddish-brown flat plates dotted with diagnostic small resin pockets ("pitch pockets") on the plate faces; small 1.5–2.5 in. persistent egg-shaped cones with small sharp prickles.',
    siteAndSoil:
      'Widespread upland Piedmont and Upstate SC pine tolerant of dry, nutrient-poor, rocky acidic clays and loams (pH 4.5–6.2); crooked J-shaped basal crook in seedlings enables sprouting after fire.',
    keyPestsAndExamNotes:
      'Classic Upstate SC disease exam target: Littleleaf Disease—a complex of Phytophthora cinnamomi feeding on fine roots in heavy, eroded, poorly aerated Piedmont clay + nitrogen deficiency, causing tufted short chlorotic needles and premature death after age 20, followed by Southern Pine Beetle attack.'
  },
  {
    id: 'pinus-palustris',
    commonName: 'Longleaf Pine',
    scientificName: 'Pinus palustris',
    family: 'Pinaceae',
    group: 'conifer',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Fascicle / Needle',
    leafTrait:
      'Very long, lustrous dark-green needles 8–18 in. long in fascicles of 3, densely tufted like pom-poms at the ends of stout twigs ending in large silvery-white fringed terminal buds ("candling").',
    barkAndFruit:
      'Coarse orange-brown scaly plates; massive 6–10 in. dull-brown cones armed with small recurved prickles; unique fire-adapted multi-year ground-level "grass stage" before vertical bolting.',
    siteAndSoil:
      'Deep, well-drained acidic sands and sandy loams of Southeast sandhills and coastal plain (pH 4.5–6.0); deep taproot confers superior windfirmness and drought resilience.',
    keyPestsAndExamNotes:
      'Significantly more resistant to Southern Pine Beetle (heavy resin flow pitches out beetles) and fusiform rust than Loblolly Pine; deep taproot makes large field-dug B&B transplanting difficult without root pruning.'
  },
  {
    id: 'pinus-virginiana',
    commonName: 'Virginia Pine',
    scientificName: 'Pinus virginiana',
    family: 'Pinaceae',
    group: 'conifer',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Fascicle / Needle',
    leafTrait:
      'Short (1.5–3 in.), stout, stiff, strongly TWISTED yellow-green needles strictly in fascicles of 2; purplish-glaucous young twigs.',
    barkAndFruit:
      'Thin, flaky orange-brown to dark gray scaly bark; retains dead lower branches and old persistent 1.5–2.5 in. prickly cones across the crown for many years ("scrub pine" silhouette).',
    siteAndSoil:
      'Hardy pioneer of eroded Upstate SC red clays, dry shale slopes, and impoverished acidic sites (pH 4.5–6.2); shallow root system.',
    keyPestsAndExamNotes:
      'Short-lived pioneer with shallow roots prone to windthrow, ice breakage, pine tip moth, pitch canker, and Ips/Southern Pine Beetle outbreaks once stands become overstocked.'
  },
  {
    id: 'taxodium-distichum',
    commonName: 'Bald Cypress',
    scientificName: 'Taxodium distichum',
    family: 'Cupressaceae',
    group: 'gymnosperm-deciduous',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'DECIDUOUS gymnosperm: soft, flat, feathery sage-green linear needles (1/2–3/4 in.) arranged two-ranked along slender deciduous branchlets that turn copper-russet and drop intact as a unit every autumn (contrast Dawn Redwood: OPPOSITE branchlets!).',
    barkAndFruit:
      'Fibrous, cinnamon-red-brown stringy bark on a strongly tapered, fluted buttressed trunk; forms woody pneumatophores ("cypress knees") in flooded soils; 1-in. globose wrinkly resinous cones shattering into scales.',
    siteAndSoil:
      'Native to hypoxic swamps yet outstanding in dry compacted urban street tree pits; prefers acidic soils (pH 4.5–6.8)—develops iron chlorosis above pH 7.2.',
    keyPestsAndExamNotes:
      'Exam favorite! Do NOT mistake normal autumn copper foliage drop for conifer mortality. Strong excurrent apical control makes it resilient to wind; rarely troubled by fatal pests (bagworms and cypress twig gall midge are mostly cosmetic).'
  },
  {
    id: 'tsuga-canadensis',
    commonName: 'Eastern Hemlock',
    scientificName: 'Tsuga canadensis',
    family: 'Pinaceae',
    group: 'conifer',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Fascicle / Needle',
    leafTrait:
      'Short (1/3–2/3 in.), flat, blunt dark-green needles on tiny woody pegs (sterigmata) in two-ranked flat sprays, with TWO crisp white stomatal bands underneath plus tiny upside-down needles appressed along top of twig.',
    barkAndFruit:
      'Cinnamon-brown scaly bark maturing into deep broad fissures showing purplish streaks when outer scales are shaved; flexible nodding terminal leader (unlike rigid spruce/fir tips) and tiny 3/4-in. pendant cones.',
    siteAndSoil:
      'Cool, humid, shaded ravines and north slopes (including Upstate SC mountain gorges) with moist, well-drained acidic organic soils (pH 4.5–6.0); very shallow roots intolerant of drought, heat, wind exposure, road salt, and grade disturbance.',
    keyPestsAndExamNotes:
      'Devastated across the Appalachians and Upstate SC by Hemlock Woolly Adelgid (Adelges tsugae — white cottony ovisacs at needle bases on twig undersides; managed with systemic imidacloprid/dinotefuran or horticultural oil) and Elongate Hemlock Scale.'
  },
  {
    id: 'picea-abies',
    commonName: 'Norway Spruce',
    scientificName: 'Picea abies',
    family: 'Pinaceae',
    group: 'conifer',
    regions: ['national-isa'],
    arrangement: 'Fascicle / Needle',
    leafTrait:
      'Stiff, 4-sided (quadrangular in cross-section—rolls easily between thumb and forefinger!) dark-green 1/2–1 in. needles mounted singly on raised woody pegs that leave bare twigs rough like a grater.',
    barkAndFruit:
      'Reddish-brown scaly plated bark; strong excurrent spire with sweeping ascending limbs draped in pendulous ("skirted") secondary branchlets; longest spruce cone (4–7 in. cylindrical pendant cones with diamond-pointed scales).',
    siteAndSoil:
      'Best in cool-to-moderate climates on moist, well-drained acidic-to-neutral loams (pH 5.0–7.0); declines under Southeast summer night heat and poorly drained clay.',
    keyPestsAndExamNotes:
      'Classic host of Cool-Season Spruce Spider Mite (Oligonychus ununguis — active spring & fall, dormant in midsummer heat; tap over white paper), Cytospora canker on lower limbs, and Cooley/Eastern spruce gall adelgids.'
  },
  {
    id: 'juniperus-virginiana',
    commonName: 'Eastern Redcedar',
    scientificName: 'Juniperus virginiana',
    family: 'Cupressaceae',
    group: 'conifer',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Fascicle / Needle',
    leafTrait:
      'Dimorphic evergreen foliage on the same tree: sharp prickly awl-shaped juvenile needles AND 4-ranked appressed scale-like adult foliage turning bronze-green in winter; aromatic cedar fragrance.',
    barkAndFruit:
      'Ashen reddish-brown bark peeling in long, thin fibrous vertical strips on fluted trunks; dioecious—females bear waxy glaucous blue berry-like fleshy seed cones eaten by cedar waxwings.',
    siteAndSoil:
      'Extreme drought, wind, alkaline limestone, and poor eroded clay survivor (pH 4.7–8.0) across Upstate SC old fields and national rights-of-way; strictly requires full sun and rejects wet swamps.',
    keyPestsAndExamNotes:
      'Obligate alternate host of Cedar-Apple Rust (Gymnosporangium juniperi-virginianae — forms golf-ball-sized brown galls extruding bright orange gelatinous telial horns in spring rains that infect crabapples/hawthorns) and heavy Bagworm (Thyridopteryx ephemeraeformis) defoliation.'
  },
  {
    id: 'cornus-florida',
    commonName: 'Flowering Dogwood',
    scientificName: 'Cornus florida',
    family: 'Cornaceae',
    group: 'hardwood-opposite',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Opposite',
    leafTrait:
      'Simple, opposite, oval-acuminate leaf (3–6 in.) with prominent arcuate veins curving parallel to the wavy margin ("latex thread" veins stretch softly when leaf is gently torn apart); deep red-purple autumn color.',
    barkAndFruit:
      'Distinctive dark gray-brown square blocky "alligator-hide" bark; flattened onion-dome ("pagoda") flower buds opening into 4 notched white/pink showy bracts (not true petals), followed by glossy scarlet drupes.',
    siteAndSoil:
      'Understory native requiring dappled afternoon shade (especially in Upstate SC heat), organic mulch, and moist, well-drained acidic soil (pH 5.5–6.5); shallow roots hate drought, flooding, string-trimmers, and compaction.',
    keyPestsAndExamNotes:
      'MADCapHorse "D" = Dogwood (Opposite!). Sun-stressed/wounded trees attract Dogwood Borer (Synanthedon scitula); cool-wet mountain sites suffer fatal Dogwood Anthracnose (Discula destructiva), plus powdery mildew (Erysiphe pulchra).'
  },
  {
    id: 'cercis-canadensis',
    commonName: 'Eastern Redbud',
    scientificName: 'Cercis canadensis',
    family: 'Fabaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, alternate, broadly cordate (heart-shaped) entire leaf (3–5 in.) with palmate basal veins and characteristic pulvinus (swollen cushion) at BOTH ends of the petiole; zigzag slender twigs lacking a true terminal bud.',
    barkAndFruit:
      'Dark gray scaly outer bark exposing cinnamon-orange underbark; magenta-pink pea-like flowers borne directly on old wood trunks/limbs (cauliflory) before leaf-out, forming flat papery 2–3 in. brown legume pods.',
    siteAndSoil:
      'Adaptable understory tree thriving across acidic-to-alkaline well-drained soils (pH 5.5–8.0) in full sun to partial shade; intolerant of standing water (non-nitrogen-fixing legume subfamily Cercidoideae!).',
    keyPestsAndExamNotes:
      'Exam nuances: NON-nodulating legume (does not fix atmospheric N2); highly susceptible to Verticillium Wilt (Verticillium dahliae), Botryosphaeria dieback canker under drought stress, and tight V-crotch splitting.'
  },
  {
    id: 'lagerstroemia-indica',
    commonName: 'Crape Myrtle',
    scientificName: 'Lagerstroemia indica',
    family: 'Lythraceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, small (1–3 in.) oblong-elliptic smooth leathery leaves arranged sub-opposite, alternate, or occasionally whorled on 4-angled winged young twigs; vibrant orange-red-yellow fall color (especially L. indica × fauriei hybrids).',
    barkAndFruit:
      'Signature smooth, muscular, exfoliating mottled gray, cinnamon, and cream bark; showy summer panicles of crinkled flowers blooming on CURRENT SEASON\'S NEW WOOD, leaving 6-valved persistent woody capsules.',
    siteAndSoil:
      'Signature Southeast and Upstate SC heat-loving small ornamental requiring full sun (6+ hrs for bloom and mildew prevention) and well-drained acidic-to-neutral clay/loam (pH 5.0–7.0).',
    keyPestsAndExamNotes:
      '#1 Southeast pruning trap: "Crape Murder" (internodal heading/topping) is NEVER pollarding—it destroys CODIT boundaries, triggers decay, weakly attached watersprouts, and heavy Crape Myrtle Aphid + Crape Myrtle Bark Scale (Acanthococcus lagerstroemiae — white felt scale bleeding pink hemolymph when crushed + black sooty mold). Use USDA National Arboretum hybrids (\'Natchez\', \'Muskogee\', \'Tuscarora\') for powdery mildew resistance.'
  },
  {
    id: 'magnolia-grandiflora',
    commonName: 'Southern Magnolia',
    scientificName: 'Magnolia grandiflora',
    family: 'Magnoliaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, large (5–10 in.) thick leathery evergreen elliptic leaf, glossy dark green above and frequently coated with rusty-brown tomentum (indumentum) beneath; large fuzzy stipular buds leaving complete encircling stipular scars around twigs.',
    barkAndFruit:
      'Smooth gray-brown fragrant lenticellate bark developing tight scales on old trunks; massive 8–12 in. fragrant creamy-white summer blossoms maturing into cone-like aggregate follicles extruding bright red seeds on silky threads.',
    siteAndSoil:
      'Rich, moist, well-drained acidic-to-neutral soils (pH 5.0–6.8); fleshy, unsuberized rope-like roots resent root disturbance, winter transplanting, compaction, and mower injury (leave low skirted branches to self-mulch where space permits!).',
    keyPestsAndExamNotes:
      'Hosts Magnolia Scale (Neolecanium cornuparvum — huge 1/2-in. pinkish-waxy soft scale in northern/mountain range) and False Oleander Scale (Pseudaulacaspis cockerelli — white armored scale causing yellow blotches across Upstate SC/Southeast).'
  },
  {
    id: 'betula-nigra',
    commonName: 'River Birch',
    scientificName: 'Betula nigra',
    family: 'Betulaceae',
    group: 'hardwood-alternate',
    arrangement: 'Alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    leafTrait:
      'Simple, alternate, rhombic-ovate (diamond-wedged base) doubly serrate leaf (1.5–3.5 in.), glossy green above and whitish beneath, turning clear yellow before dropping.',
    barkAndFruit:
      'Striking salmon-pink, cinnamon, and papery curling exfoliating bark maturing into dark rough scales at base of multi-stem clumps; pendulous catkins and upright cylindrical strobiles shedding winged nutlets in LATE SPRING (unique spring-seeding birch).',
    siteAndSoil:
      'Heat-tolerant native floodplain birch ideal for Southeast/Upstate SC wet spots and urban clays, provided soil stays ACIDIC (pH 4.5–6.5); drops interior yellow leaves rapidly if hit by sudden midsummer drought.',
    keyPestsAndExamNotes:
      'Crucial exam selection rule: HIGH resistance to Bronze Birch Borer (Agrilus anxius), which kills white-barked northern birches (B. pendula, B. papyrifera), BUT suffers severe alkaline Iron Chlorosis at pH > 6.8 and spiny witch-hazel gall aphids.'
  },
  {
    id: 'fagus-grandifolia',
    commonName: 'American Beech',
    scientificName: 'Fagus grandifolia',
    family: 'Fagaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, alternate, papery oblong-ovate leaf with straight parallel pinnate veins each terminating directly in a single coarse marginal tooth; turns golden-bronze and remains papery tan-white marcescent all winter. Unmistakable 3/4–1 in. slender sharp cigar-shaped imbricate buds!',
    barkAndFruit:
      'Thin, smooth, steel-gray bark permanently retained even on massive mature trunks (prime target for destructive initials carving); prickly 4-valved bur enclosing sweet triangular 3-sided beechnuts.',
    siteAndSoil:
      'Moist, rich, well-drained acidic forest soils (pH 5.0–6.5) across eastern forests and Upstate SC creek slopes; extremely dense, shallow, fibrous surface root mat.',
    keyPestsAndExamNotes:
      'Extreme construction intolerance—even 2 in. of clay fill, compaction, or sudden canopy exposure kills shallow feeder roots and sunscalds thin bark. Threatened nationally by Beech Bark Disease (Cryptococcus fagisuga scale + Neonectria fungi) and Beech Leaf Disease (Litylenchus crenatae).'
  },
  {
    id: 'fraxinus-pennsylvanica',
    commonName: 'Green Ash',
    scientificName: 'Fraxinus pennsylvanica',
    family: 'Oleaceae',
    group: 'hardwood-opposite',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Opposite',
    leafTrait:
      'Pinnately compound, OPPOSITE leaf with 5–9 stalked, lance-elliptic serrate leaflets (green on both sides, unlike pale-backed White Ash); D-shaped ("flat-topped") leaf scars with lateral buds sitting directly on top of the scar (vs U-shaped notched scar on White Ash).',
    barkAndFruit:
      'Firm gray-brown bark with tight interlacing diamond-shaped ridges and furrows; dioecious with hanging clusters of single paddle-shaped oar samaras.',
    siteAndSoil:
      'Historically overplanted bottomland survivor tolerant of floodplains, drought, road salt, compaction, and high pH (pH 5.5–8.0).',
    keyPestsAndExamNotes:
      'MADCapHorse "A" = Ash (Opposite + Pinnately Compound). Decimated across North America and Upstate SC by Emerald Ash Borer (Agrilus planipennis — D-shaped exit holes, S-galleries, blonding woodpecker flecking, basal epicormics); never specify new untreated ash plantings and exercise extreme caution climbing EAB-brittle wood (ANSI Z133).'
  },
  {
    id: 'ulmus-americana',
    commonName: 'American Elm',
    scientificName: 'Ulmus americana',
    family: 'Ulmaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, alternate, two-ranked oval leaf (3–6 in.) with doubly serrate margins, oblique (asymmetrical/inequilateral) base, and rough/smooth upper blade turning golden yellow.',
    barkAndFruit:
      'Iconic high-arching vase-shaped decurrent cathedral crown; cross-section of dark gray bark reveals alternating creamy-white and reddish-brown "bacon-strip" layers; flat notched circular papery wafer samaras in early spring.',
    siteAndSoil:
      'Tolerates urban compaction, wet floodplains, alkaline soils (pH 5.5–8.0), and de-icing salt.',
    keyPestsAndExamNotes:
      'Classic vascular wilt benchmark: Dutch Elm Disease (Ophiostoma novo-ulmi vectored by elm bark beetles and root grafts). Modern plantings require proven DED-tolerant selections (\'Princeton\', \'Valley Forge\', \'Jefferson\', \'New Harmony\') plus early structural pruning to prevent included-bark V-crotches.'
  },
  {
    id: 'ulmus-parvifolia',
    commonName: 'Lacebark / Chinese Elm',
    scientificName: 'Ulmus parvifolia',
    family: 'Ulmaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, alternate, small (1–2.5 in.) glossy dark-green leathery leaf with SIMPLY serrate teeth (unlike doubly serrate native elms) and slightly oblique base; semi-evergreen to reddish-gold late fall.',
    barkAndFruit:
      'Showy puzzle-piece exfoliating bark mottling gray, green, orange, and tan exposing bright orange lenticels (contrast dreaded weedy Siberian Elm U. pumila, which has rough gray furrowed bark and spring seed!). Flowers and ripens notched wafer samaras in AUTUMN.',
    siteAndSoil:
      'Tough urban street/parking-lot survivor across Upstate SC and national cities; thrives in compacted clays, drought, heat islands, and pH 5.5–8.0.',
    keyPestsAndExamNotes:
      'High genetic resistance to Dutch Elm Disease and Elm Leaf Beetle! Watch for tight codominant branch unions requiring structural reduction cuts, and never confuse U. parvifolia (desirable autumn-seeding Lacebark Elm) with U. pumila (weak-wooded, pest-ridden spring-seeding Siberian Elm).'
  },
  {
    id: 'gleditsia-triacanthos-inermis',
    commonName: 'Thornless Honeylocust',
    scientificName: 'Gleditsia triacanthos var. inermis',
    family: 'Fabaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Bipinnately AND pinnately compound alternate leaves on the same shoot carrying 15–30 tiny (1/2–1 in.) oblong leaflets creating bright dappled light and self-mulching golden fall leaflets that blow away without raking.',
    barkAndFruit:
      'Gray-brown platy bark with upturned curled vertical plate edges (wild species bears vicious branched 3-pronged trunk thorns; urban var. inermis cultivars like \'Skyline\' and \'Shademaster\' are thornless and mostly podless rather than bearing 12-in. twisted brown pods).',
    siteAndSoil:
      'Superior urban street-tree tolerance of alkaline soils (pH 6.0–8.2), road salt, drought, compaction, and turf competition (note: Gleditsia does NOT form nitrogen-fixing Rhizobium root nodules, unlike Black Locust Robinia pseudoacacia!).',
    keyPestsAndExamNotes:
      'Overplanting monoculture cautionary tale: heavy pressure from Honeylocust Plant Bug + Webworm (Mimosa webworm Homadaula anisocentra webbing foliage brown), Honeylocust Spider Mite in hot reflective pavement, and fatal Thyronectria / Nectria stem cankers around pruning wounds.'
  },
  {
    id: 'juglans-nigra',
    commonName: 'Black Walnut',
    scientificName: 'Juglans nigra',
    family: 'Juglandaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Large (12–24 in.) odd- or functionally even-pinnately compound alternate leaf (terminal leaflet often small or aborted) with 15–23 serrate aromatic lance-ovate leaflets; stout twig slice reveals diagnostic buff-tan CHAMBERED PITH and monkey-face 3-lobed leaf scars.',
    barkAndFruit:
      'Dark chocolate-black deeply diamond-furrowed bark (shaved outer ridge reveals dark coffee-brown underbark); 2-in. globose pungent yellow-green indehiscent husk enclosing corrugated edible walnut shell.',
    siteAndSoil:
      'Deep, rich, well-drained alluvial bottomlands and fertile loams (pH 6.0–7.5); deep taproot resists late transplanting.',
    keyPestsAndExamNotes:
      '#1 ISA exam example of ALLELOPATHY: roots, hulls, and leaves exude JUGLONE (5-hydroxy-1,4-naphthoquinone), wilting/killing sensitive plants within and beyond the dripline (tomatoes, azaleas/rhododendrons, white pine, crabapples). Threatened by Thousand Cankers Disease (Geosmithia morbida + walnut twig beetle Pityophthorus juglandis).'
  },
  {
    id: 'ginkgo-biloba',
    commonName: 'Ginkgo / Maidenhair Tree',
    scientificName: 'Ginkgo biloba',
    family: 'Ginkgoaceae',
    group: 'gymnosperm-deciduous',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'DECIDUOUS gymnosperm ("living fossil"): unmistakable fan-shaped leaf with dichotomous (forking Y-veined) parallel venation lacking a central midrib, often notched into 2 lobes ("biloba"), emerging in clusters on knobby short spur shoots and dropping synchronously bright butter-yellow after first hard frost.',
    barkAndFruit:
      'Ashy gray corky ridged bark; strictly DIOECIOUS—female trees produce naked fleshy plum-like seeds (NOT botanical fruits!) whose outer sarcotesta reeks of rancid vomit/butter due to BUTYRIC ACID.',
    siteAndSoil:
      'Remarkably resilient street tree tolerating air pollution, de-icing salt, compacted urban clay/silt, confined pits, heat, and pH 5.0–8.0 (only hates waterlogged anaerobic soil).',
    keyPestsAndExamNotes:
      'Mandatory ISA tree-selection rule: specify ONLY grafted/vegetatively propagated MALE cultivars (e.g., \'Autumn Gold\', \'Princeton Sentry\', \'Magyar\')—never seedling stock, which takes 20+ years to reveal sex and drop malodorous slip-hazard butyric-acid seeds. Virtually free of serious insect and fungal pests!'
  },
  {
    id: 'platanus-acerifolia',
    commonName: 'London Planetree',
    scientificName: 'Platanus × acerifolia',
    family: 'Platanaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, alternate, large maple-like 3–5 palmate-lobed coarse leaf; conical brown winter bud stays completely hidden inside the hollow swollen base of the petiole (subpetiolar bud) until leaf drop, leaving a 360° ring scar around the bud!',
    barkAndFruit:
      'Camouflage exfoliating bark shedding in large plates to reveal olive-green, cream, and tan inner bark (tends toward olive/buff vs stark chalk-white upper limbs of American Sycamore); multiple (usually 2, occasionally 3) bristly 1-in. spherical achene balls hanging together on a single stalk.',
    siteAndSoil:
      'Hybrid cross (P. occidentalis × P. orientalis) bred for extreme urban tolerance: compacted street cutouts, air pollution, high pH (5.5–8.0), heat, drought, and wet soils.',
    keyPestsAndExamNotes:
      'Much higher resistance to Sycamore Anthracnose (Apiognomonia veneta) than native American Sycamore (\'Bloodgood\', \'Exclamation\'), BUT susceptible to Powdery Mildew, Bacterial Leaf Scorch (Xylella fastidiosa), Canker Stain (Ceratocystis platani — lethal vascular fungus spread on unsterilized pruning saws/wound dressings!), and Sycamore Lace Bug.'
  },
  {
    id: 'platanus-occidentalis',
    commonName: 'American Sycamore',
    scientificName: 'Platanus occidentalis',
    family: 'Platanaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, alternate, huge (4–9 in. wide) shallowly 3–5 lobed coarse leaf with sinuate teeth, hollow petiole base enclosing conical bud, and encircling leafy stipules on vigorous shoots.',
    barkAndFruit:
      'Massive floodplain trunk with brown scaly lower bark transitioning abruptly to dazzling ghost-white smooth exfoliating upper limbs; achene fruit balls hang SINGLY (1 ball per long pendulous stalk, vs 2+ paired balls on London Planetree).',
    siteAndSoil:
      'Fast-growing riparian giant of Southeast/Upstate SC riverbanks and nationwide floodplains; tolerates wet hypoxic soils, compaction, and pH 5.5–7.8, but giant root flare heaves narrow sidewalks.',
    keyPestsAndExamNotes:
      'Chronic host of Sycamore Anthracnose (cool wet spring shoot/bud blight creating crooked "witches\'-broom" zigzag twig architecture), Bacterial Leaf Scorch in late summer, Sycamore Lace Bug (stippled bronzed leaves with black tar spots underneath), and Canker Stain (sanitize tools between trees!).'
  },
  {
    id: 'sabal-palmetto',
    commonName: 'Sabal Palmetto / Cabbage Palm',
    scientificName: 'Sabal palmetto',
    family: 'Arecaceae',
    group: 'palm-monocot',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Spiral Frond',
    leafTrait:
      'ARBORESCENT MONOCOT: evergreen costapalmate (curved central midrib arching downward into fan) fronds 3–6 ft wide bearing thread-like marginal filaments, unarmed smooth petioles, and a SINGLE survival apical meristem ("heart" / bud) at the crown apex.',
    barkAndFruit:
      'Unbranched columnar stem covered in weaving crisscrossed leaf-base "boots" that eventually slough to gray pseudobark; NO vascular cambium, NO secondary diameter growth, NO growth rings, and NO CODIT wound closure (wounds from climbing spikes are permanent!). Drooping branched inflorescences produce shiny black 1/3-in. drupes.',
    siteAndSoil:
      'South Carolina & Florida Official State Tree; coastal native planted across SC (cold-hardy to Zone 8a/warm 7b microclimates). Thrives in sand, salt spray, hurricane winds, and poor drainage; transplant strictly in warm summer soils (≥65–70°F) when adventitious root initiation is active.',
    keyPestsAndExamNotes:
      'High-yield ISA Palm Rules (ANSI A300): NEVER climb live palms with gaffs/spikes (permanent vascular bundle holes), NEVER "hurricane-cut" / over-prune green fronds above the horizontal 9-to-3 o\'clock plane (steals mobile K & Mg from remaining fronds, causing Potassium Deficiency translucent orange/necrotic older-frond spotting and pencil-pointing trunk taper!), and monitor for Texas Phoenix Palm Decline / Lethal Bronzing phytoplasma and Ganoderma butt rot (conk at base = immediate removal).'
  },
  {
    id: 'prunus-yedoensis',
    commonName: 'Yoshino Cherry',
    scientificName: 'Prunus × yedoensis',
    family: 'Rosaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, alternate, elliptic-ovate doubly serrate leaf (2.5–4.5 in.) bearing a pair of diagnostic small red-dark NECTARY GLANDS on the upper petiole near the blade base; yellow-orange fall color.',
    barkAndFruit:
      'Smooth glossy mahogany-gray bark striped with prominent horizontal corky lenticels; fragrant blush-white 5-petaled blossoms in early spring before leaves, followed sparingly by tiny bitter black drupes.',
    siteAndSoil:
      'Requires full sun and strictly WELL-DRAINED moist acidic-to-neutral loam (pH 5.5–7.0); rapid root rot death in waterlogged compacted clay or over-irrigated turf.',
    keyPestsAndExamNotes:
      'Short-lived ornamental (20–35 yrs) heavily attacked by Peachtree/Lesser Peachtree Borers at wounded trunk bases, White Peach Scale, Japanese Beetle skeletonizing, Shot-Hole leaf spot, Bacterial Canker (Pseudomonas syringae gummosis), and Phytophthora root rot.'
  },
  {
    id: 'tilia-cordata',
    commonName: 'Littleleaf Linden',
    scientificName: 'Tilia cordata',
    family: 'Malvaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, alternate, small (1.5–3 in.) skewed-cordate (lopsided heart-shaped) finely serrate dark-green leaf with tufts of rusty-orange hairs in vein axils beneath; plump lopsided red-green mucilaginous 2-scaled winter buds.',
    barkAndFruit:
      'Smooth gray young bark developing neat flat interlacing ridges; pyramidal dense crown; intensely fragrant June cymes of pale-yellow flowers subtended by a distinctive strap-shaped leafy flight bract carrying pea-sized woody nutlets.',
    siteAndSoil:
      'Popular urban street tree tolerant of alkaline soil (pH 5.5–7.8), clay, and drought once established, though sensitive to heavy road de-icing salt.',
    keyPestsAndExamNotes:
      'Notorious for basal suckers, stem-girdling roots when planted too deep, Japanese Beetle upper-canopy lace skeletonizing, Linden Aphids dripping heavy honeydew on parked cars (CRITICAL EXAM RULE: NEVER apply systemic neonicotinoids like dinotefuran or imidacloprid to lindens—lethal to foraging bees via nectar; fatal Oregon bumblebee kill case study!).'
  },
  {
    id: 'celtis-occidentalis',
    commonName: 'Common Hackberry',
    scientificName: 'Celtis occidentalis',
    family: 'Cannabaceae',
    group: 'hardwood-alternate',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Alternate',
    leafTrait:
      'Simple, alternate, two-ranked ovate-acuminate leaf with strongly oblique (lop-sided) 3-veined base, serrate upper 2/3 margin (smooth near base), rough sandpaper texture, and finely CHAMBERED PITH at twig nodes (related Sugarberry C. laevigata in Southeast has smoother entire leaf margins).',
    barkAndFruit:
      'Unmistakable light-gray bark studded with hard, layered, corky wart-like ridges and projections; solitary dark-purple 1/3-in. sweet thin-fleshed drupes on slender stalks eaten by winter birds.',
    siteAndSoil:
      'Ultra-tough urban survivor handling alkaline limestone, heavy clay, compaction, wind, drought, flooding, heat, and road salt (pH 5.5–8.2).',
    keyPestsAndExamNotes:
      'Foliage almost universally covered with Hackberry Nipple Gall Psyllids (Pachypsylla celtidismamma — cosmetic raised bumps on leaves; zero threat to tree health, DO NOT spray!) and dense twig witches\'-brooms caused by eriophyid mite + powdery mildew complex.'
  },
  {
    id: 'catalpa-speciosa',
    commonName: 'Northern Catalpa',
    scientificName: 'Catalpa speciosa',
    family: 'Bignoniaceae',
    group: 'hardwood-opposite',
    regions: ['national-isa', 'upstate-sc-southeast'],
    arrangement: 'Whorled',
    leafTrait:
      'Simple, huge (6–12 in.) cordate entire tropical-looking leaves arranged in WHORLS of 3 (or opposite pairs) per node, lacking fragrance when crushed (unlike malodorous Southern Catalpa C. bignonioides); circular sunken leaf scars resembling suction cups.',
    barkAndFruit:
      'Gray-brown scaly ridged bark; showy upright late-spring panicles of ruffled white bell flowers spotted yellow and purple, maturing into 12–20 in. hanging cylindrical "cigar/Indian bean" capsules splitting to release fringed winged seeds.',
    siteAndSoil:
      'Adaptable across wet bottomlands, dry urban vacant lots, and acidic-to-alkaline soils (pH 5.5–8.0).',
    keyPestsAndExamNotes:
      'MADCapHorse "Cap" = Caprifoliaceae & Catalpa (classic Whorled / Opposite arrangement exam example!). Coarse litter from flowers and winter pods; periodically completely defoliated by black-and-yellow Catalpa Sphinx Moth caterpillars (Ceratomia catalpae) and susceptible to Verticillium Wilt.'
  }
]

export const PEST_DISORDER_PROFILES: PestDisorderProfile[] = [
  {
    id: 'emerald-ash-borer',
    name: 'Emerald Ash Borer (EAB)',
    scientificOrAgent: 'Agrilus planipennis (Coleoptera: Buprestidae)',
    category: 'insect-borer',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'All North American native true ashes (Fraxinus pennsylvanica, F. americana, F. nigra, F. profunda) and White Fringetree (Chionanthus virginicus); Mountain-ash (Sorbus) is NOT a true ash and is immune.',
    diagnosticSigns:
      'Crisp 1/8-in. D-SHAPED adult exit holes in bark; serpentine S-shaped frass-packed larval galleries etched across phloem/outer sapwood; flattened cream larvae with bell-shaped abdominal segments; metallic emerald-green 1/2-in. bullet-shaped adults.',
    symptoms:
      'Upper-canopy thinning and progressive top-down dieback (starts at 1–2 in. upper branches), prolific epicormic sprouting along lower trunk/base, vertical bark splits over callus ridges, and bright tan "blonding" bark flecking from woodpeckers hunting overwintering larvae.',
    managementExamRule:
      'Kills healthy AND stressed ashes within 2–5 years once infested. High-value trees with <30–50% canopy loss can be protected via trunk-injected Emamectin Benzoate every 2–3 years (highest efficacy even at higher pest pressure) or annual spring soil/trunk Imidacloprid/Dinotefuran. Brittle rapid-drying wood creates extreme climbing tie-in failure hazard (ANSI Z133).'
  },
  {
    id: 'southern-pine-beetle',
    name: 'Southern Pine Beetle (SPB)',
    scientificOrAgent: 'Dendroctonus frontalis (Coleoptera: Curculionidae: Scolytinae)',
    category: 'insect-borer',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'Loblolly Pine (Pinus taeda), Shortleaf Pine (P. echinata), Virginia Pine (P. virginiana), Pitch Pine; Longleaf and Slash Pines resist better via copious resin flow.',
    diagnosticSigns:
      'White-to-pinkish "popcorn-sized" resin pitch tubes concentrated in bark crevices along mid-to-lower bole; winding S-SHAPED egg galleries crisscrossing inner bark; reddish boring dust in bark scales; tiny 3-mm dark-brown rounded-posterior beetles (no posterior spines) + wedge-shaped blue-gray sapwood stain from symbiotic Ophiostoma fungi.',
    symptoms:
      'Rapid whole-crown needle fade turning pale yellowish-green -> bright red-brown -> bare dead snags in expanding multi-tree "SPB spots" driven by aggregation pheromones, often initiated by lightning strikes, Littleleaf Disease, compaction, or dense unthinned stands.',
    managementExamRule:
      '#1 destructive pine insect in Upstate SC and the Southeast! Unlike Ips, mass-attacking SPB kills vigorous surrounding pines once pheromone spots ignite. Management: cut-and-remove or cut-and-leave infested green-crowned buffer trees ahead of expanding spot head, thin stands to boost resin defense, avoid wounding pines in warm weather, and never confuse rounded-end SPB S-galleries with spiny-end Ips vertical Y/H-galleries.'
  },
  {
    id: 'ips-engraver-beetles',
    name: 'Ips Engraver Beetles',
    scientificOrAgent: 'Ips avulsus (4-spined), Ips grandicollis (5-spined), Ips calligraphus (6-spined)',
    category: 'insect-borer',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'Stressed, drought-stricken, construction-damaged, or storm-snapped pines (Loblolly, Shortleaf, Virginia, White Pine) and spruce across Southeast and national forests.',
    diagnosticSigns:
      'Clean VERTICAL I-, Y-, or H-SHAPED egg galleries radiating from a central nuptial chamber in inner bark (usually FREE of packed frass, unlike SPB); tiny cylindrical beetles with a scooped-out CONCAVE rear declivity lined with 4–6 pairs of spines; small reddish pitch tubes ON bark plates or dry orange boring dust on drought-depleted trees.',
    symptoms:
      'Scattered individual trees or small pockets showing top-kill (especially small Ips avulsus killing upper crowns first while lower limbs remain green) or single-tree mortality following summer drought, root trenching, grade fill, or stacked green pine slash.',
    managementExamRule:
      'Secondary stress opportunist (rarely forms runaway multi-acre spots like SPB unless severe drought persists). Prevention is cultural/PHC: irrigate high-value pines during drought, protect TPZ from root compaction, promptly chip/remove fresh storm slash and pine logs, and remove dead/infested trees.'
  },
  {
    id: 'asian-longhorned-beetle',
    name: 'Asian Longhorned Beetle (ALB)',
    scientificOrAgent: 'Anoplophora glabripennis (Coleoptera: Cerambycidae)',
    category: 'insect-borer',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'Maples (Acer spp. — #1 preferred host, including Red, Sugar, Boxelder), Birch, Willow, Elm, Horsechestnut/Buckeye, Poplar, London Planetree, Mimosa (note: Oaks and Conifers are non-hosts).',
    diagnosticSigns:
      'Large (3/8 to 1/2 in. — pencil/dime-width!) perfectly ROUND exit holes anywhere on trunk, scaffold limbs, and exposed roots (pencil penetrates deep into heartwood xylem); chewed funnel-shaped oviposition pits weeping dark sap; coarse wood-shaving excelsior frass at base; glossy jet-black 1–1.5 in. beetle with irregular white spots and black-and-white banded long antennae.',
    symptoms:
      'Severe structural honeycombing of heartwood causing green-limb failure in calm weather, upper branch dieback, yellowing leaves, and bark cracking.',
    managementExamRule:
      'Federally regulated USDA APHIS quarantine eradication pest (active quarantine zones include Charleston/Hollywood SC, NY, MA, OH!). Exam action: IMMEDIATELY photograph/collect specimen, record exact GPS/address, halt movement of firewood/chips, and report to state department of agriculture / USDA APHIS for mandatory eradication.'
  },
  {
    id: 'hemlock-woolly-adelgid',
    name: 'Hemlock Woolly Adelgid (HWA)',
    scientificOrAgent: 'Adelges tsugae (Hemiptera: Adelgidae)',
    category: 'insect-sucking',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'Eastern Hemlock (Tsuga canadensis) and Carolina Hemlock (T. caroliniana); Western and Asian hemlocks possess high natural tolerance.',
    diagnosticSigns:
      'Conspicuous white, cottony/woolly wax ovisacs (resembling miniature Q-tip tufts) lined up along the underside of young twigs right at the base of needle petioles, most visible from late autumn through spring (aestivates as tiny black fringed nymphs in midsummer!).',
    symptoms:
      'Piercing-sucking stylets drain ray parenchyma storage cells at needle bases -> needles turn grayish-green, desiccate, and drop prematurely; bud mortality blocks new spring shoot flush, causing bottom-up/whole-crown thinning and death in 4–10 years.',
    managementExamRule:
      'CRITICAL PHC RULE: NEVER fertilize HWA-infested hemlocks with nitrogen! Nitrogen spikes amino acids in sap, triggering an explosion in adelgid fecundity and accelerating tree death. Control with dormant/horticultural oil sprays (small accessible trees) or systemic soil/trunk Imidacloprid (slow, 5+ yr residual) + Dinotefuran (fast knockdown for heavily infested trees), plus biological predator beetles (Laricobius nigrinus).'
  },
  {
    id: 'gloomy-and-soft-scales',
    name: 'Gloomy Scale, Soft Scales & Sooty Mold',
    scientificOrAgent: 'Melanaspis tenebricosa (Armored / Diaspididae) vs. Coccidae Soft Scales (Tuliptree, Magnolia, Lecanium)',
    category: 'insect-sucking',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'Gloomy Scale: Red Maple & Freeman Maple in urban parking lots/streetscapes; Soft Scales: Tulip Poplar, Magnolia, Oaks, Maples, Crape Myrtle.',
    diagnosticSigns:
      'ARMORED SCALES (Diaspididae, e.g., Gloomy, Euonymus, Obscure Scale): tiny (<2 mm) removable convex waxy covers separate from insect body, bursting single ruptured parenchyma cells—ZERO HONEYDEW! SOFT SCALES (Coccidae) & Felt Scales (Eriococcidae): larger plump domes (waxy shell is part of dorsal body wall), tap pressurized PHLOEM sieve tubes, excreting copious sticky sugary HONEYDEW coated in crusty black SOOTY MOLD fungi.',
    symptoms:
      'Chlorotic foliar spotting, premature leaf drop, twig and scaffold branch dieback; sooty mold blocks photosynthetic light on leaves and fouls sidewalks/cars underneath soft scales, aphids, whiteflies, and planthoppers.',
    managementExamRule:
      '#1 ISA diagnostic distinction: Honeydew + Sooty Mold = Phloem feeder (Soft Scale, Felt/Bark Scale, Aphid, Adelgid excluded—adelgids make wax wool, minimal mold; Armored Scales NEVER produce honeydew!). Also note: standard systemic Imidacloprid controls SOFT scales well (phloem-mobile) but FAILS against ARMORED scales (must use Dinotefuran, insect growth regulators like Pyriproxyfen/Buprofezin + horticultural oil timed to crawler hatch via sticky-tape/degree-day monitoring, and reduce impervious heat-island stress!).'
  },
  {
    id: 'spider-mites',
    name: 'Spider Mites (Warm- vs. Cool-Season)',
    scientificOrAgent: 'Tetranychidae — Two-Spotted/Southern Red Mite vs. Spruce Spider Mite (Oligonychus ununguis)',
    category: 'insect-sucking',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'Cool-season Spruce Spider Mite: Spruce, Hemlock, Arborvitae, Juniper, Pine. Warm-season Mites: Honeylocust, Willow Oak, Maple, Linden, Elm, Azalea, Southern Red Mite on Holly/Camellia.',
    diagnosticSigns:
      'Beat foliage over a white sheet of paper ("tap test"): tiny 8-legged arachnid specks crawl and leave greenish/rusty streaks when crushed (predatory phytoseiid mites move much faster); fine silk webbing and spherical amber/pearl eggs under hand lens along needle bases and leaf veins.',
    symptoms:
      'Fine pale yellow/white pinpoint STIPPLING and dusty bronze/russet discoloration of interior needles or foliage without chewed margins, progressing to premature needle cast.',
    managementExamRule:
      'High-yield PHC traps: (1) TIMING—Cool-season Spruce Spider Mite feeds in cool SPRING and AUTUMN and lays dormant eggs during hot July/August (spraying in midsummer wastes miticide on empty damage!), whereas Two-Spotted Spider Mite explodes in hot, dusty midsummer drought; (2) Broad-spectrum pyrethroids, carbaryl, and systemic Imidacloprid KILL predatory mites and stimulate mite reproduction ("hormoligosis"), causing severe secondary spider mite flare-ups! Treat with Horticultural Oil, Insecticidal Soap, or selective Miticides after confirming live active mites via white-paper tap.'
  },
  {
    id: 'spongy-moth',
    name: 'Spongy Moth (formerly Gypsy Moth)',
    scientificOrAgent: 'Lymantria dispar (Lepidoptera: Erebidae)',
    category: 'insect-defoliator',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'Oaks (Quercus — #1 preferred), Sweetgum, Birch, Willow, Poplar, Apple/Crabapple, Linden; older instars also strip White Pine, Hemlock, and Spruce (Tulip Poplar, Ash, Dogwood, and Black Walnut are highly resistant!).',
    diagnosticSigns:
      'Buff/chamois-colored spongy felt-like teardrops of 500–1,000 eggs plastered on bark, rocks, RVs, and outdoor furniture from August to April; hairy caterpillars with 5 PAIRS OF BLUE DOTS followed by 6 PAIRS OF RED DOTS down the back; flightless creamy white females and brown zigzag-flying males.',
    symptoms:
      'Heavy spring leaf chewing/complete canopy defoliation in May–June forcing trees to expend stored starch reserves for a second flush of small leaves.',
    managementExamRule:
      'Healthy hardwoods tolerate 1 defoliation event, but 2–3 consecutive years (or 1 heavy defoliation on evergreens like hemlock/pine, which cannot refoliate easily) opens trees to lethal Armillaria root rot and Two-Lined Chestnut Borer. PHC: scrape/destroy egg masses into soapy water before hatch, apply Bacillus thuringiensis kurstaki (Btk) ONLY to young 1st–2nd instar larvae actively feeding, or insect growth regulator Tebufenozide (Mimic) to save non-target predators.'
  },
  {
    id: 'bagworm-fall-webworm',
    name: 'Bagworm vs. Fall Webworm & Tent Caterpillar',
    scientificOrAgent: 'Thyridopteryx ephemeraeformis (Psychidae) vs. Hyphantria cunea / Malacosoma americanum',
    category: 'insect-defoliator',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'Bagworm: Eastern Redcedar, Leyland Cypress, Arborvitae, Juniper, Bald Cypress, Honeylocust. Fall Webworm: Pecan, Hickory, Walnut, Persimmon, Sweetgum, Cherry (80+ hardwoods).',
    diagnosticSigns:
      'BAGWORM: 1.5–2 in. spindle-shaped tough silk bags disguised with host needle/leaf fragments hanging individually like tiny cones (females remain wingless inside bag; tightly wrapped silk attachment band can GIRDLE growing twigs!). FALL WEBWORM: ugly silk webs enveloping the TIPS/ENDS of branches in midsummer–autumn with caterpillars feeding INSIDE the web (contrast Eastern Tent Caterpillar: compact silk tents built strictly in INTERIOR BRANCH CROTCHES in early SPRING, leaving tent to feed!).',
    symptoms:
      'Bagworm completely strips evergreens (causing permanent dead zones or tree death because conifers rarely resprout from bare wood). Fall webworm skeletons/defoliates branch tips late in season when season photosynthesis is largely complete (aesthetic only!).',
    managementExamRule:
      'Hand-pick and cut silk girdling bands of overwintering bagworm bags before late-May hatch, or spray Btk / Spinosad on newly hatched June larvae while bags are <1/2 in. For late-summer Fall Webworm on deciduous trees, damage is purely cosmetic—prune out accessible webs or break open nests for birds/wasps rather than drenching large canopies with broad-spectrum insecticides.'
  },
  {
    id: 'oak-wilt',
    name: 'Oak Wilt',
    scientificOrAgent: 'Bretziella fagacearum (formerly Ceratocystis fagacearum)',
    category: 'fungal-vascular',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'All Oaks (Quercus): RED OAK GROUP (bristle-tipped: Northern Red, Pin, Willow, Southern Red, Shumard) dies rapidly in 3–8 weeks; WHITE OAK GROUP (rounded lobes: White, Post, Bur) declines slowly branch-by-branch over years; Live Oaks die rapidly in clonal root-grafted pockets.',
    diagnosticSigns:
      'Sweet-smelling gray/tan fungal SPORE MATS (pressure pads) cracking bark open on killed Red Oaks (never form on White Oaks!), attracting sap-feeding Nitidulid beetles; brown-black vascular streaking in outer sapwood ring; positive PCR/culture lab test.',
    symptoms:
      'Leaves bronze/scorch abruptly from apex and margins inward toward base while leaf base may still be partly green, dropping a carpet of green-and-bronze leaves in early-to-mid summer from top of crown downward.',
    managementExamRule:
      'Two transmission pathways dictate two mandatory exam controls: (1) OVERLAND Nitidulid beetles carry spores to fresh wounds -> NEVER prune oaks during high-risk spring/early-summer flight (April–July; Feb–June in warm South), and if emergency storm/utility cuts are unavoidable, IMMEDIATELY paint fresh oak wounds within minutes (the ONE primary ISA exception where wound dressing is recommended!); (2) UNDERGROUND root grafts (90% of local spread) -> sever interconnected roots 4–5 ft deep BEFORE removing infected trees using a vibratory plow/trencher along primary + secondary barrier lines, and use macro-infused Propiconazole preventively on adjacent high-value oaks.'
  },
  {
    id: 'dutch-elm-disease',
    name: 'Dutch Elm Disease (DED)',
    scientificOrAgent: 'Ophiostoma novo-ulmi & Ophiostoma ulmi',
    category: 'fungal-vascular',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'American Elm (Ulmus americana — highly susceptible), Red/Slippery Elm (U. rubra), European Elms; Lacebark Elm (U. parvifolia) and bred American Elm cultivars (\'Valley Forge\', \'Princeton\') have strong resistance.',
    diagnosticSigns:
      'Distinct discontinuous dark-brown streaking in the current outer sapwood xylem ring when twig bark is peeled back; brood galleries of Native Elm Bark Beetle (Hylurgopinus rufipes) and European/Banded Elm Bark Beetles under dead elm bark.',
    symptoms:
      'Sudden midsummer "FLAGGING" (wilting, curling, and bright yellow-then-brown leaves on an isolated upper branch caused by beetle twig-crotch feeding) vs rapid whole-tree bottom-up wilt when transmitted through root grafts with an infected neighbor.',
    managementExamRule:
      'Integrated DED program ("Sanitation First"): promptly remove and debark/chip all dead and dying elm wood before spring beetle emergence, sever root grafts (trenching 4–5 ft deep) between elms within 35–50 ft prior to removal, therapeutically prune beetle-flagged limbs if <5–10% crown affected (cutting ≥5–10 ft of streak-free wood below visible vascular discoloration), and protect high-value elms every 2–3 years via root-flare MACRO-INFUSION (high volume, low pressure into outer xylem flares) of Propiconazole or Thiabendazole.'
  },
  {
    id: 'verticillium-wilt',
    name: 'Verticillium Wilt',
    scientificOrAgent: 'Verticillium dahliae & Verticillium albo-atrum (Soil-borne vascular fungi)',
    category: 'fungal-vascular',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'SUSCEPTIBLE: Maples (Acer — especially Japanese, Norway, Sugar, Red), Eastern Redbud, Catalpa, Ash, Smoketree, Tulip Poplar, Elm, Cherry/Plum, Goldenraintree. IMMUNE / NON-HOSTS (Crucial Exam List!): ALL Conifers/Gymnosperms (Pine, Spruce, Bald Cypress, Ginkgo), ALL Oaks (Quercus), Birch, Beech, Dogwood, Sweetgum, Sycamore, Willow, Honeylocust, Crape Myrtle, Hawthorn, Crabapple.',
    diagnosticSigns:
      'Diagnostic vascular sapwood streaking when bark is shaved on symptomatic live branches: OLIVE-GREEN streaking in Maples, dark brown/black streaking in Redbud, tan-brown in Ash/Elm; resting MICROSCLEROTIA survive 10+ years in soil without a host!',
    symptoms:
      'Sudden unilateral (one-sided!) branch or sector foliar scorching, wilting, stunting, and dieback triggered by hot summer transpiration stress; trees may exhibit acute death or chronic multi-year decline walled off partially by CODIT Wall 4 new annual rings.',
    managementExamRule:
      'NO curative fungicide exists once xylem is colonized (fungicides do not cure Verticillium!). Management: prune out dead limbs cleanly (do not over-fertilize with high quick-release N; maintain balanced moisture, K, and mulch to help tree lay down healthy uninfected outer xylem rings), and NEVER replant another susceptible species like Maple or Redbud into contaminated soil—always replant with an IMMUNE species (Oak, Birch, Sweetgum, Dogwood, Ginkgo, or Conifer).'
  },
  {
    id: 'armillaria-root-rot',
    name: 'Armillaria Root & Butt Rot (Shoestring Root Rot)',
    scientificOrAgent: 'Armillaria mellea, A. tabescens (ringless Southeast species), & Armillaria spp. (Basidiomycota)',
    category: 'fungal-decay-foliar',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'Hundreds of hardwoods and conifers—especially drought-, defoliation-, or construction-stressed Oaks, Maples, Pines, Hemlocks, Cherries, and Dogwoods.',
    diagnosticSigns:
      'Thick, snowy-WHITE MYCELIAL FANS (felt-like sheets smelling of fresh mushrooms) peeled directly between dead inner bark and outer sapwood at root collar/buttress roots; glossy black/dark-brown flattened shoestring-like RHIZOMORPHS under bark and creeping through soil; autumn clusters of golden-tan HONEY MUSHROOMS around trunk base or flare.',
    symptoms:
      'White rot delignification of structural anchor roots and lower butt -> progressive upper-crown thinning, undersized chlorotic foliage, premature fall color, flat/sunken dead panels at root flare, bleeding basal resin on conifers, and sudden catastrophic whole-tree uprooting/windthrow with decayed stubby roots.',
    managementExamRule:
      'TRAQ structural red flag! No chemical cure rescues advanced structural root decay. Prevent by eliminating predisposing stressors (drought, deep planting/mulch volcanoes, spongy moth defoliation, grade fill/compaction); use Air Excavation Tool (supersonic air spade) for root collar inspection to assess remaining sound buttress roots and decay extent; remove high-risk trees near targets and grind out infected stumps/roots before replanting.'
  },
  {
    id: 'phytophthora-root-crown-rot',
    name: 'Phytophthora Root, Crown Rot & Bleeding Canker',
    scientificOrAgent: 'Phytophthora cinnamomi, P. ramorum, P. cactorum, P. citricola (Oomycota — Water Molds)',
    category: 'fungal-decay-foliar',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'Shortleaf Pine (Littleleaf Disease), Dogwood, Beech, Red/Sugar Maple, Cherry, Crabapple, Rhododendron/Azalea, Boxwood, Fraser Fir, Coast Live Oak / Tanoak (Sudden Oak Death P. ramorum on West Coast & nursery trade).',
    diagnosticSigns:
      'NOT a true fungus—diploid Oomycete ("water mold") releasing motile biflagellate ZOOSPORES that swim through saturated soil water films! Reddish-brown brittle necrotic feeder roots whose outer cortex sloughs off easily leaving bare white stele ("rat-tail" roots), and cinnamon-brown sharply marginated necrotic inner-bark cambial lesions at soil line.',
    symptoms:
      'Dark rusty-red or black oozing BLEEDING CANKERS on lower trunk bark (especially Beech, Dogwood, Maple, Oak), overall stunted pale-green/yellow foliage, dull wilting despite wet soil, and rapid hot-weather collapse.',
    managementExamRule:
      'Standard fungal fungicides fail against Oomycetes! Prevention is hydrological & cultural FIRST: pull back mulch volcanoes to expose root flare, relieve soil compaction, correct poor drainage/over-irrigation, and avoid deep planting. Where systemic chemical aid is warranted on high-value specimens, use oomycete-specific PHOSPHITES (potassium phosphite / fosetyl-Al) or mefenoxam.'
  },
  {
    id: 'anthracnose-sycamore-dogwood',
    name: 'Sycamore & Dogwood Anthracnose',
    scientificOrAgent: 'Apiognomonia veneta (Sycamore), Discula destructiva (Dogwood), Apiognomonia errabunda (Oak/Maple/Ash)',
    category: 'fungal-decay-foliar',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'American Sycamore (severe), White Oak, Ash, Sugar/Red Maple, Black Walnut, and Flowering Dogwood (Discula destructiva is lethal, unlike cosmetic shade-tree foliar anthracnoses!).',
    diagnosticSigns:
      'Tiny tan-to-black acervuli fruiting pustules arranged along undersides of necrotic leaf veins and sunken twig cankers; conidia splash in cool wet spring rain (50–60°F during budbreak/leaf expansion).',
    symptoms:
      'Irregular tan-to-dark-brown necrotic blotches strictly following and straddling LEAF VEINS (distinguishes biotic anthracnose from uniform marginal abiotic drought/salt scorch!), twisted cupped spring leaves, spring leaf drop, and on Sycamore: repeated terminal bud/shoot blight forcing lateral buds into crooked zigzag WITCHES\'-BROOMS. On Dogwood (Discula): purple-rimmed leaf spots -> water-sprout infection -> lethal main-stem girdling cankers from bottom of crown UP.',
    managementExamRule:
      'Contrast the two exam paradigms: Common shade-tree anthracnose (Sycamore, White Oak, Ash, Maple) ceases once warm dry summer weather arrives and trees refoliate—DO NOT routinely spray mature shade trees (clean up fallen leaves/twigs, prune dead cankered twigs, promote air circulation, plant resistant London Planetree cultivars). Conversely, true Discula Dogwood Anthracnose in cool humid microclimates CAN kill trees—plant resistant cultivars (\'Appalachian Spring\') or Kousa hybrids in morning sun with good airflow, mulch root zones, never prune watersprouts in wet weather without leaving tree defense intact, and use labeled springtime protective fungicides if warranted.'
  },
  {
    id: 'bacterial-leaf-scorch',
    name: 'Bacterial Leaf Scorch (BLS)',
    scientificOrAgent: 'Xylella fastidiosa (Xylem-limited fastidious bacterium)',
    category: 'bacterial',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'Red Oak group (Pin Oak, Northern Red Oak, Scarlet Oak, Willow Oak, Southern Red Oak), American Sycamore, London Planetree, Red/Sugar Maple, Elm, Sweetgum, Mulberry.',
    diagnosticSigns:
      'Microscopic bacteria multiply inside water-conducting XYLEM vessels and form sticky biofilm plugs blocking water transport; vectored tree-to-tree by xylem-sap-feeding insects (Sharpshooter leafhoppers, Spittlebugs, Treehoppers); confirmed ONLY via ELISA or PCR laboratory testing collected in late summer (August–September).',
    symptoms:
      'Looks innocuous in spring/early summer, then every LATE SUMMER (late July–September) irregular brown marginal leaf scorch erupts on older leaves along specific branches, bordered on the inside by a diagnostic bright YELLOW OR REDDISH HALO separating brown dead margin from green inner blade! Recurs and spreads to more branches each successive year with progressive twig/limb dieback (unlike one-time abiotic drought scorch, which hits whole crown uniformly without a sharp yellow halo).',
    managementExamRule:
      'Chronic, incurable systemic disease (eventually fatal over 5–15 years). Management focuses on extending functional lifespan: alleviate root drought stress with deep irrigation + organic wood-chip mulch, prune dead hazardous limbs, avoid heavy quick-release nitrogen, and optionally suppress annual symptom severity (not cure!) via annual late-spring trunk micro-injection of Oxytetracycline antibiotic + Paclobutrazol growth regulator.'
  },
  {
    id: 'fire-blight',
    name: 'Fire Blight',
    scientificOrAgent: 'Erwinia amylovora (Gram-negative bacterium)',
    category: 'bacterial',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'Strictly Rosaceae family: Pear (Callery/Bradford, Fruiting Pear), Crabapple/Apple, Hawthorn, Serviceberry, Cotoneaster, Pyracantha, Mountain-Ash, Quince (NEVER infects non-Rosaceae trees like oaks, maples, or pines!).',
    diagnosticSigns:
      'Milky-white to amber sticky droplets of BACTERIAL OOZE exuding from blighted shoots and sunken darkened overwintering bark cankers during warm, humid spring weather (≥65°F + rain), splashed by rain and tracked directly into open blossoms by pollinating bees and flies.',
    symptoms:
      'Blossoms turn water-soaked black; succulent young shoot tips wilt rapidly and curl 180° over into a classic "SHEPHERD\'S CROOK" with scorched black/dark-brown leaves clinging stubbornly to the dead twig as if torched by a blowtorch.',
    managementExamRule:
      'High-yield ISA pruning & sanitation protocol: (1) NEVER over-fertilize susceptible crabapples/pears with high nitrogen or heavy dormant pruning (flushes succulent tender shoots that bacteria invade rapidly!); (2) Best pruned during DRY DORMANT WINTER weather cutting 8–12+ inches BELOW the visible sunken canker edge; if emergency summer removal is done in dry weather, cut 12–18 in. below symptoms into 2-year+ wood and disinfect tools (70% alcohol or 10% bleach—oil blades after bleach) or break/cut exclusively in dry weather well away from bacterial ooze; plant resistant crabapple cultivars (\'Adirondack\', \'Prairifire\', \'Sargent\').'
  },
  {
    id: 'alkaline-iron-manganese-chlorosis',
    name: 'Alkaline Soil Iron / Manganese Chlorosis',
    scientificOrAgent: 'Abiotic Soil Chemistry — High Soil pH (> 7.0–7.2) Micronutrient Insolubility',
    category: 'abiotic',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'Iron (Fe) Chlorosis: Pin Oak (Quercus palustris), Willow Oak, White Oak, River Birch (Betula nigra), Bald Cypress, Sweetgum, White Pine. Manganese (Mn) Chlorosis: Red Maple (Acer rubrum), Freeman Maple, Sugar Maple.',
    diagnosticSigns:
      'Soil pH test reveals alkaline pH (> 7.0–7.5, often near limestone gravel, fresh concrete sidewalks/mortar leaching calcium carbonate, or over-limed turf) PLUS foliar tissue analysis (iron may physically exist in soil, yet precipitates into insoluble ferric oxides unavailable to root hairs!).',
    symptoms:
      'IMMOBILE NUTRIENT SIGNATURE: crisp INTERVEINAL CHLOROSIS (bright yellow-to-ivory leaf tissue while leaf veins remain sharply dark green like a road map) appearing FIRST and most severely on YOUNGER, NEWEST OUTER/UPPER LEAVES! (Contrast MOBILE nutrients Nitrogen and Magnesium, which turn OLDER inner/lower leaves yellow first!). Advanced chronic cases develop marginal necrosis, stunted leaves, and upper-twig dieback.',
    managementExamRule:
      'Three-tier ISA prescription by speed vs permanence: (1) FASTEST short-term green-up (days-to-weeks, lasts 1 season): foliar chelate spray; (2) MEDIUM-TERM (1–3 years): trunk micro-injection of ferric ammonium citrate or manganese sulfate, OR soil drench/injection using the RIGHT chelate for soil pH—CRITICAL EXAM RULE: standard Fe-EDTA breaks down above pH 6.5–7.0, so alkaline soils > pH 7.2 REQUIRE Fe-EDDHA chelate!; (3) LONG-TERM root-zone correction: incorporate elemental sulfur + broad organic wood-chip mulch ring (note: calcareous soils buffered with free calcium carbonate resist permanent whole-site pH lowering—choose alkaline-tolerant species like Bur/Chinkapin Oak, Hackberry, Linden, or Kentucky Coffeetree next time!).'
  },
  {
    id: 'broadleaf-herbicide-drift',
    name: 'Broadleaf Growth-Regulator Herbicide Injury',
    scientificOrAgent: 'Abiotic Chemical — Synthetic Auxins (2,4-D, Dicamba, MCPP, Triclopyr, Aminopyralid)',
    category: 'abiotic',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'All broadleaf deciduous hardwoods—most dramatically sensitive: Redbud, Oaks, Boxelder, Maples, Dogwood, Tulip Poplar, Hackberry, Birch, Grape/Tomato indicator plants (grasses are unaffected!).',
    diagnosticSigns:
      'Abiotic multi-species pattern: symptoms appear SIMULTANEOUSLY across taxonomically unrelated broadleaf trees, shrubs, and weeds sharing a property line, lawn edge, or prevailing wind corridor following warm-weather lawn "Weed-and-Feed" application (especially volatile Dicamba / ester 2,4-D vapor drift above 85°F OR root uptake of soil-mobile Dicamba/Picloram/Imazapyr leached into tree root zones 2–3× wider than the dripline!).',
    symptoms:
      'Classic synthetic-auxin EPINASTY on actively expanding shoots: downward leaf cupping, upward taco-rolling, elongated narrow strap-like ("fern-leaf" / shoe-string) blades with parallel-crowded pale veins, twisted S-curved petioles and shoot tips, without insect cast skins or fungal fruiting bodies.',
    managementExamRule:
      'Distinguish vapor/spray drift (strongest on windward lower/outer canopy facing treated lawn) from root uptake (distributed throughout upper/entire crown because herbicide travels up xylem from extensive shallow lawn roots!). Management: NEVER apply "weed-and-feed" containing Dicamba, Atrazine, or soil-active sterilants (Imazapyr, Bromacil, Pramitol) over tree root zones; irrigate thoroughly to dilute/flush root zone and support recovery (activated charcoal soil drench binds residual soil herbicides if caught immediately), mulch to replace turf under trees, and hold off pruning distorted shoots until next spring\'s budbreak reveals actual dieback.'
  },
  {
    id: 'stem-girdling-roots-deep-planting',
    name: 'Stem-Girdling Roots (SGR) & Deep-Planting Collar Disorder',
    scientificOrAgent: 'Abiotic Structural / Nursery & Installation Defect',
    category: 'abiotic',
    regions: ['national-isa', 'upstate-sc-southeast'],
    hosts:
      'Sugar Maple, Norway Maple, Red/Freeman Maple, Littleleaf Linden, Zelkova, Elm, Pine, Oaks, and any container-grown or B&B tree planted with buried root flare or uncorrected circling container roots.',
    diagnosticSigns:
      'Trunk plunges straight into ground like a "telephone pole" or utility post WITHOUT any visible widening basal root flare; air-spade or hand trowel excavation uncovers structural flare buried 3–12 in. below soil/excess nursery soil ball + woody roots curving tangentially tightly across and embedding into trunk phloem/xylem.',
    symptoms:
      'Flattened or sunken concave side of lower trunk above the strangling root, stunted twig elongation, early autumn coloration on the girdled side of the crown, dieback of upper scaffold tips, leaning/instability in wind, and sudden snapping cleanly AT or just below ground line during storms.',
    managementExamRule:
      'ANSI A300 (Clause 10 Planting & Clause 12 Root Management) prevention beats cure: ALWAYS locate the topmost structural root flare BEFORE digging hole depth so the root flare sits at or slightly above finished grade, shave/box-cut outer 1 in. of circling container root balls at planting, and limit organic mulch to 2–4 in. pulled strictly clear of trunk bark (ZERO mulch volcanoes!). For established trees, excavate root collar with an Air Excavation Tool and selectively chisel-sever offending non-essential girdling roots ONLY if removal will not destabilize the tree or destroy >25–30% of functional water transport.'
  }
]
