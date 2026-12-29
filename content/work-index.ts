/**
 * Editorial index for the Projects page and the case-study headers.
 * Full copy still lives in content/projects.ts and data/projects/*.
 */
export const FILTERS = [
  'All',
  'Neuroscience',
  'Machine Learning',
  'Healthcare AI',
  'Biomedical Research',
  'Data Science',
  'Experiments',
] as const
export type Filter = (typeof FILTERS)[number]

export type Tier = 'main' | 'project' | 'archive' | 'minor'
export type Maturity = 'Honors thesis' | 'Research' | 'Industry' | 'Independent study' | 'Hackathon' | 'Coursework' | 'Prototype'

export interface WorkEntry {
  slug: string
  name: string
  tier: Tier
  /** how far the work has been taken, so a concept is not read as a finished result */
  maturity: Maturity
  /** one line for the at-a-glance grid */
  short: string
  metric: string
  question: string
  place: string
  when: string
  fields: Exclude<Filter, 'All'>[]
  /** plain-language answer to "so what?" */
  why: string
  did: string
  approach: string
  status: string
  stack?: string[]
  code?: string
  live?: string
}

/** Ordered by importance. */
export const workIndex: WorkEntry[] = [
  {
    slug: 'rangel-prosocial-aid',
    maturity: 'Honors thesis',
    name: 'Receiving Prosocial Aid',
    tier: 'main',
    short: 'Rangel Lab',
    metric: 'Honors thesis · 4 brain regions',
    question: 'What happens in the brain of an animal receiving help?',
    place: 'Rangel Lab, UC San Diego',
    when: 'Fall 2026 to Spring 2027',
    fields: ['Neuroscience', 'Biomedical Research', 'Machine Learning'],
    why: 'Studies of helping mostly record the helper. Much less is known about the animal being helped.',
    did: 'Designed my honors thesis: a behavioral vocabulary for the recipient, a synchronization and preprocessing plan, and two aims covering spectral analysis and decoding.',
    approach: 'Annotate behavior in CinePlex, align it with LFP, compare spectra across states, then test whether neural features predict the state on held-out sessions.',
    status: 'Cognitive Science Honors thesis, Fall 2026 to Spring 2027. Research design complete; analysis upcoming.',
    stack: ['CinePlex', 'NeuroExplorer', 'MATLAB', 'Python', 'Welch PSD', 'Time-frequency', 'Logistic regression', 'Grouped CV'],
  },
  {
    slug: 'sternson-behavioral-ml',
    maturity: 'Research',
    name: 'Behavioral Machine Learning',
    tier: 'main',
    short: 'Sternson Lab',
    metric: '0.85 mean ROC-AUC · 8,200 frames',
    question: 'Can a machine recognize when one mouse is observing another?',
    place: 'Sternson Lab, UC San Diego',
    when: '2025 to 2026',
    fields: ['Machine Learning', 'Neuroscience', 'Data Science'],
    why: 'Scoring long recordings by hand doesn’t scale, and a single metric hides the moments where a model fails.',
    did: 'Labeled 8,200 frames, engineered the features, trained the classifier and built the tool people used to review and correct it.',
    approach: 'SLEAP pose tracking on two animals, features for distance and facing direction, XGBoost, then frame-by-frame review of the misses.',
    status: '0.85 mean ROC-AUC in five-fold cross-validation across frames. Neighboring frames are highly correlated, so the score can overstate performance on new recordings. Analyses contributed to work presented at SfN 2025.',
  },
  {
    slug: 'neural-decoder-steinmetz',
    maturity: 'Independent study',
    name: 'Neural Decoding',
    tier: 'project',
    short: 'BIPN 162',
    metric: '71.3% accuracy vs 47.2% shuffled',
    question: 'Can neural activity predict a decision?',
    place: 'BIPN 162 group project and independent work',
    when: '2025',
    fields: ['Neuroscience', 'Machine Learning', 'Data Science'],
    why: 'With hundreds of neurons and few trials, a decoder can look good by accident. The control matters as much as the score.',
    did: 'Built a decoder with my BIPN 162 group on International Brain Laboratory data, then a separate one on Steinmetz et al. recordings.',
    approach: 'Logistic regression on spike counts, held-out trials and cross-validation, then the same model on scrambled labels.',
    status: '71.3% held-out accuracy across 1,557 neurons, against 47.2% on average when labels were shuffled.',
    stack: ['Python', 'pandas', 'scikit-learn', 'PCA', 'Permutation tests'],
    code: 'https://github.com/ishikanahar/Bipn162FinalProject',
  },
  {
    slug: 'luveo-compliance-copilot',
    maturity: 'Industry',
    name: 'Healthcare AI Evaluation',
    tier: 'main',
    short: 'Luveo Health',
    metric: '43 knowledge cards · ML internship',
    question: 'How do you trace every controlled dose, and trust the AI that explains it?',
    place: 'Luveo Health',
    when: 'June to September 2026',
    fields: ['Healthcare AI', 'Machine Learning'],
    why: 'Hospitals must account for every controlled dose. A compliance assistant that confidently fills in a missing field is worse than one that asks.',
    did: 'Built Pip’s evaluation pipeline, added checks for 43 knowledge cards, wrote missing-context regression tests and shipped a React and FastAPI demo for eight medication scenarios.',
    approach: 'Evaluation runs stored in PostgreSQL with their scenario and reply, traced in Langfuse, with deterministic checks kept apart from the language model.',
    status: 'Machine Learning internship completed September 2026. Everything shown here uses fictional examples.',
    stack: ['Python', 'PostgreSQL', 'FastAPI', 'React', 'Langfuse', 'pytest', 'HL7 v2.5', 'FHIR R4'],
  },
  {
    slug: 'owkin-foundation-model-evaluation',
    maturity: 'Hackathon',
    name: 'K-Scope',
    tier: 'project',
    short: 'Owkin hackathon, San Francisco',
    metric: 'First place · pathology models',
    question: 'Is the model reading the tissue, or taking a shortcut?',
    place: 'Owkin hackathon, San Francisco',
    when: 'July 2026',
    fields: ['Healthcare AI', 'Biomedical Research', 'Machine Learning'],
    why: 'A pathology model can be right for the wrong reason, and accuracy will never tell you.',
    did: 'Built the first evidence-card interface for K-Scope and helped frame the evaluation, on a team of four.',
    approach: 'Remove one concept from the model’s representation, and compare the damage with removing something random of the same size.',
    status: 'First place at the Owkin hackathon. A hackathon prototype, not clinical validation.',
    stack: ['Phikon-v2', 'Linear probes', 'Ablation', 'D3.js', 'MCP', 'Python'],
    code: 'https://github.com/ishikanahar/K-scope',
  },
  {
    slug: 'momentum',
    maturity: 'Prototype',
    name: 'MOMentum',
    tier: 'project',
    short: 'UCSD × YC hackathon',
    metric: 'FastAPI · FAISS · Claude',
    question: 'When should an AI speak first?',
    place: 'UC San Diego × Y Combinator hackathon',
    when: '2025 to present',
    fields: ['Experiments', 'Machine Learning'],
    why: 'Most assistants wait to be asked. The useful moment is often the one before that.',
    did: 'Designed the interface and built the FastAPI, retrieval and Claude backend.',
    approach: 'Combine tasks, place and focus into one state, retrieve what is relevant, then decide whether to nudge.',
    status: 'Working prototype. The device signals are simulated.',
    stack: ['Python', 'FastAPI', 'Claude API', 'sentence-transformers', 'FAISS', 'JavaScript'],
    code: 'https://github.com/ishikanahar/momentum',
    live: 'https://ishikanahar.github.io/momentum/frontend/',
  },
  {
    slug: 'designed-to-expire',
    maturity: 'Coursework',
    name: 'Designed to Expire',
    tier: 'project',
    short: 'SYN 100, Group 8',
    metric: '3D demo · rules engine',
    question: 'Could your glasses tell you how long a product will last?',
    place: 'SYN 100, UC San Diego',
    when: 'Fall 2026',
    fields: ['Experiments'],
    why: 'People won’t type every purchase into an app. A cue in the lens arrives at the moment of choosing.',
    did: 'Drafted the proposal and built the interactive website, the 3D glasses demo and the recommendation engine.',
    approach: 'Open, deterministic rules: score durability, planet and people, then compare products on the same shelf within the shopper’s budget.',
    status: 'Presented at the SYN 100 symposium. A class prototype with sample scores.',
    stack: ['JavaScript', 'Three.js', 'SVG', 'Netlify', 'Rules engine'],
    live: 'https://dte8.netlify.app/',
  },
  {
    slug: 'skillsoft-product-analytics',
    maturity: 'Industry',
    name: 'Skillsoft Conversation Analytics',
    tier: 'archive',
    short: 'Internship',
    metric: 'Tableau · Power BI',
    question: 'What if learners never say the keyword?',
    place: 'Skillsoft, remote internship',
    when: 'July to September 2024',
    fields: ['Data Science'],
    why: 'People describe skills in their own words. A course finder that waits for the exact term sends them to the wrong place.',
    did: 'Analyzed CAISY beta logs, found missing technical keywords behind poor course matches and presented the examples.',
    approach: 'Read conversation logs, group repeated requests, chart engagement in Tableau and Power BI.',
    status: 'Internship completed. Recommendations delivered to product, content and engineering.',
    stack: ['Tableau', 'Power BI', 'Excel'],
  },
  {
    slug: 'adwave-aaf',
    maturity: 'Coursework',
    name: 'Adwave',
    tier: 'archive',
    short: 'AAF competition',
    metric: 'Campaign plansbook',
    question: 'How does a team turn a brief into a campaign?',
    place: 'AAF District 15 competition',
    when: '2024 to 2025',
    fields: ['Experiments'],
    why: 'Good work still has to be explained to people who weren’t in the room.',
    did: 'Contributed to campaign planning and the final plansbook.',
    approach: 'Research, positioning, creative direction, then a live pitch.',
    status: 'Plansbook and presentation completed for the competition.',
  },
]

export const tier = (t: Tier) => workIndex.filter((w) => w.tier === t)
export const getEntry = (slug: string) => workIndex.find((w) => w.slug === slug)!
export const nextEntry = (slug: string) =>
  workIndex[(workIndex.findIndex((w) => w.slug === slug) + 1) % workIndex.length]
