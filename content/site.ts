/**
 * Site-wide identity, positioning, and verified contact links.
 * Empty string or "[Ishika..." placeholders are hidden from public UI.
 */

export const site = {
  name: 'Ishika',
  fullName: 'Ishika Nahar',
  role: 'Computational Neuroscience / Machine Learning & Healthcare AI',
  school: 'UC San Diego',
  degree:
    'B.S. Cognitive Science (Machine Learning & Neural Computation) | B.S. Neurobiology',
  graduation: 'Expected June 2027',
  gpa: '3.8/4.0 Cognitive Science major GPA',
  honors: 'Cognitive Science Honors · Provost Honors · FREEMIND Program 2026',
  location: 'San Diego, CA',
  origin: 'Kolkata, India',
  tagline: "Let's build the things we wish already existed.",
  intro:
    "I'm a Cognitive Science Honors student at UC San Diego, double majoring in Cognitive Science and Neurobiology. I study how the brain shapes behavior and build machine learning systems for neuroscience and healthcare.",
  availability: 'Open to research and industry roles from June 2027',
  email: 'inahar@ucsd.edu',
  phone: '(858) 214-9187',
  links: {
    linkedin: 'https://www.linkedin.com/in/ishikanahar05/',
    github: 'https://github.com/ishikanahar',
    resume: '/Ishika_Nahar_Resume.pdf',
    scholar: '',
  },
} as const

export const socialLinks = {
  email: site.email,
  linkedin: site.links.linkedin,
  github: site.links.github,
} as const

/** Helper: is a link a real value (not empty, not a placeholder)? */
export function isRealLink(value: string | undefined): value is string {
  return Boolean(value) && !value!.startsWith('[Ishika')
}
