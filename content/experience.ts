export interface ExperienceRole {
  id: string
  organization: string
  title: string
  timeline: string
  location: string
  context: string
  bullets: string[]
  skills: string[]
  caseStudySlug?: string
}

export const experienceRoles: ExperienceRole[] = [
  {
    id: 'rangel',
    organization: 'Rangel Lab, UC San Diego',
    title: 'Cognitive Science Honors Thesis',
    timeline: 'Fall 2026 to present',
    location: 'San Diego, CA',
    context:
      'Designing and carrying out an honors thesis on neural dynamics in the recipient of prosocial aid, with Dr. Lara Rangel.',
    bullets: [
      'Developed a proposal to study neural activity in a restrained rat as a partner learns to release it.',
      'Defined the recipient’s behavioral states across restraint, release and after release, including self-grooming, social sniffing and allogrooming.',
      'Proposed aligning behavioral annotations with neural recordings to compare local field potential spectra across states and test whether neural activity predicts behavior.',
    ],
    skills: ['LFP analysis', 'Behavioral annotation', 'Neural decoding (proposed)', 'Honors research'],
    caseStudySlug: 'rangel-prosocial-aid',
  },
  {
    id: 'luveo',
    organization: 'Luveo Health',
    title: 'Machine Learning Intern',
    timeline: 'June to September 2026',
    location: 'San Diego, CA',
    context:
      'Built evaluation tooling for Pip, a hospital-pharmacy compliance assistant, so engineers could trace why an answer went wrong.',
    bullets: [
      'Built an evaluation pipeline linking each test run to the scenarios and responses it produced.',
      'Extended automated checks across 43 pharmacy knowledge cards and tested how Pip handled missing clinical context.',
      'Used Langfuse to inspect prompts, tool calls, and response times; built a React and FastAPI demo for eight medication scenarios using HL7 v2.5 and FHIR R4.',
    ],
    skills: ['PostgreSQL', 'Langfuse', 'FastAPI', 'React', 'AI Evaluation'],
    caseStudySlug: 'luveo-compliance-copilot',
  },
  {
    id: 'sternson',
    organization: 'Sternson Lab, UC San Diego',
    title: 'Undergraduate Research Assistant',
    timeline: '2025 to 2026',
    location: 'San Diego, CA',
    context:
      'Human-in-the-loop computer-vision pipeline to quantify social observational learning in mice.',
    bullets: [
      'Trained SLEAP pose models on 8,200 labeled frames to track four landmarks per mouse during social interactions.',
      'Aligned movement features with human annotations in ELAN; trained XGBoost to detect social observation (0.85 mean ROC-AUC, 5-fold CV).',
      'Built a PyQt tool to review ambiguous video segments alongside model predictions and behavioral labels.',
    ],
    skills: ['SLEAP', 'XGBoost', 'Python', 'ELAN', 'PyQt', 'Computer Vision'],
    caseStudySlug: 'sternson-behavioral-ml',
  },
  {
    id: 'owkin',
    organization: 'Owkin hackathon, first place',
    title: 'Teammate, biomedical model evaluation',
    timeline: 'July 2026',
    location: 'San Francisco, CA',
    context:
      '1st-place team building a certify(prediction) workflow for pathology foundation-model evidence cards.',
    bullets: [
      'Built the evidence-card dashboard UI for demoing probe / necessity / specificity results without a live GPU.',
      'Collaborated on framing evaluation beyond accuracy with matched-random controls and structured caveats.',
    ],
    skills: ['Phikon-v2', 'Embeddings', 'Probes', 'Evidence cards', 'MCP'],
    caseStudySlug: 'owkin-foundation-model-evaluation',
  },
  {
    id: 'skillsoft',
    organization: 'Skillsoft Corporation',
    title: 'Product & Content Strategy Intern',
    timeline: 'July to September 2024',
    location: 'Remote',
    context:
      'Analyzed CAISY conversation logs to inform prompting and audience targeting.',
    bullets: [
      'Analyzed CAISY conversation logs in Power BI and Tableau.',
      'Identified missing technical keywords behind poor course matches and presented examples to product, content, and engineering teams.',
    ],
    skills: ['Tableau', 'Power BI', 'Excel', 'Conversation Analytics'],
    caseStudySlug: 'skillsoft-product-analytics',
  },
  {
    id: 'momentum',
    organization: 'MOMentum',
    title: 'Independent builder, started at the UC San Diego × Y Combinator hackathon',
    timeline: '2025 to present',
    location: 'San Diego, CA',
    context:
      'Context-aware personal AI prototype with interactive frontend and FastAPI + RAG + Claude backend.',
    bullets: [
      'Shipped a mobile-first interactive UI with chat, world widget, and proactive nudge surfaces.',
      'Implemented /chat (sentence-transformers + FAISS + Claude) and /nudge endpoints locally.',
    ],
    skills: ['FastAPI', 'Claude API', 'FAISS', 'sentence-transformers', 'JavaScript'],
    caseStudySlug: 'momentum',
  },
]

export const leadership = [
  {
    title: 'Technical communication',
    detail:
      'Presented lab analyses at the 2025 Society for Neuroscience Annual Meeting and demoed hackathon evaluation workflows to judges.',
  },
  {
    title: 'Leadership beyond the lab',
    detail:
      'House captain at La Martinière for Girls in Kolkata; Muir College orientation leader welcoming new students at UC San Diego.',
  },
]
