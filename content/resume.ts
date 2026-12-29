/** Mirrors public/Ishika_Nahar_Resume.pdf. */
export interface ResumeItem { org: string; role: string; meta: string; bullets: string[]; slug?: string }

export const resumeSections: { title: string; items: ResumeItem[] }[] = [
  {
    "title": "Work experience",
    "items": [
      {
        "org": "Luveo Health",
        "role": "Machine Learning Intern",
        "meta": "June 2026 – Sept 2026 · San Diego, CA",
        "bullets": [
          "Implemented PostgreSQL storage in Supabase for a pharmacy AI assistant, linking evaluation runs to scenario results and individual chat responses. Created a database view of the latest evaluation results so engineers could trace failed checks to the runs that produced them.",
          "Built a React and FastAPI demo connecting clinical and pharmacy dispensing systems for eight medication scenarios. Converted clinical events into dispensing system payloads using HL7 v2.5 and FHIR R4 and displayed a pass, warning or fail result for each scenario.",
          "Extended automated checks across 43 pharmacy knowledge cards and added regression tests for requests with missing clinical context. Used Langfuse to inspect prompts, tool calls and response times for each chat and investigate why the assistant returned incomplete answers."
        ],
        "slug": "luveo-compliance-copilot"
      },
      {
        "org": "Skillsoft Corporation",
        "role": "Product & Content Strategy Intern",
        "meta": "July 2024 – Sept 2024 · Remote",
        "bullets": [
          "Analyzed CAISY conversation logs in Power BI and Tableau to identify where missing technical keywords led to poor course recommendations. Presented recurring failure patterns to product, content and engineering teams to guide targeted changes to prompts and course matching."
        ],
        "slug": "skillsoft-product-analytics"
      }
    ]
  },
  {
    "title": "Projects",
    "items": [
      {
        "org": "Sternson Lab, UC San Diego",
        "role": "Undergraduate Research Assistant",
        "meta": "2025 – 2026 · San Diego, CA",
        "bullets": [
          "Built and maintained a Python video analysis pipeline to study how mice learn by observing one another. Trained SLEAP on 8,200 labeled frames across three batches to track four anatomical keypoints per mouse and maintain each animal’s identity across frames as the pair interacted.",
          "Converted pose tracks into frame-level feature tables in Python. Calculated head direction, angular velocity and distance between mice, then matched each frame to its ELAN annotation to create labeled training examples for detecting when one mouse observed the other.",
          "Trained an XGBoost classifier with a mean ROC-AUC of 0.85 across five folds. Compared predicted and annotated behavior on session timelines and exported a probability and preliminary label for each frame so researchers could correct predictions on new recordings.",
          "Built a PyQt review tool to inspect uncertain predictions alongside the original video. Isolated frames near the decision threshold for review and identified cases where occlusion or a swap in mouse identities could distort estimates of head direction and distance between animals."
        ],
        "slug": "sternson-behavioral-ml"
      },
      {
        "org": "Rangel Lab, UC San Diego",
        "role": "Honors Thesis in Cognitive Science",
        "meta": "Fall 2026 – Present · San Diego, CA",
        "bullets": [
          "Developing an honors thesis with Dr. Lara Rangel on neural activity in restrained rats awaiting release by a partner. The study pairs local field potential recordings with time-stamped video annotations of grooming, struggling and immobility.",
          "Outlined a signal quality protocol to flag recording gaps, unusable channels and movement artifacts before comparing active and quiet periods, reducing the risk of interpreting noise from vigorous movement as a change in neural activity.",
          "Designed a decoding analysis to compare power spectra and time-frequency patterns across brain regions and behavioral states. The model will be tested on held-out recording segments to assess how accurately neural activity predicts each behavior."
        ],
        "slug": "rangel-prosocial-aid"
      }
    ]
  },
  {
    "title": "Activities and honors",
    "items": [
      {
        "org": "Triton NeuroTech",
        "role": "EEG Workload-Adaptive Control Interface",
        "meta": "Oct 2026 – Present · San Diego, CA",
        "bullets": [
          "Member of a UC San Diego team studying whether EEG signals distinguish low- and high-demand driving tasks. The team’s design uses Welch’s method to estimate frontal theta (4–8 Hz) and parietal alpha (8–13 Hz) power in short EEG windows for a logistic regression classifier."
        ]
      },
      {
        "org": "National-Level Competitive Swimmer",
        "role": "India & UC San Diego Swim Club",
        "meta": "Jun 2019 – Dec 2025 · San Diego, CA",
        "bullets": [
          "Won 1st place in breaststroke at the CISCE National Swimming Championships and qualified for the School Games Federation of India competition. Placed ninth nationally and continued competing at the collegiate level as a member of the UC San Diego Swim Club."
        ]
      }
    ]
  }
]

export const resumeSkills: [string, string][] = [
  [
    "Data engineering and software",
    "Python, SQL, PostgreSQL, Supabase, FastAPI, Git, Langfuse, AWS SageMaker, HL7 v2.5, FHIR R4"
  ],
  [
    "Analysis and machine learning",
    "NumPy, pandas, scikit-learn, XGBoost, PyTorch, SLEAP, ELAN, PyQt, Power BI, Tableau"
  ]
]
