import { site } from '@/content/site'

/** Ways to reach her, set as large type rather than icon buttons. */
export function ContactLines() {
  const rows = [
    ['Schedule', 'Schedule a conversation', site.links.schedule],
    ['Email', site.email, `mailto:${site.email}`],
    ['Phone', site.phone, `tel:+1${site.phone.replace(/\D/g, '')}`],
    ['Resume', 'Open the PDF', site.links.resume],
    ['LinkedIn', 'in/ishikanahar05', site.links.linkedin],
    ['GitHub', 'ishikanahar', site.links.github],
  ]
  return (
    <ul className="max-w-[44rem] border-b border-border">
      {rows.map(([k, v, href]) => (
        <li key={k} className="border-t border-border">
          <a
            href={href}
            {...(href.startsWith('mailto') || href.startsWith('tel') ? {} : { target: '_blank', rel: 'noreferrer' })}
            className="group grid min-h-14 grid-cols-[5.5rem_1fr] items-baseline gap-4 py-3.5 sm:grid-cols-[8rem_1fr]"
          >
            <span className="text-muted-foreground">{k}</span>
            <span className="font-display text-[clamp(1.25rem,2vw,1.75rem)] tracking-[-0.015em] transition-transform duration-500 group-hover:translate-x-2">
              {v}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export const CONTACT_COPY =
  'I’m always interested in conversations about computational neuroscience, neurotechnology, machine learning and building useful things. I’m looking for research, post-baccalaureate and full-time roles from June 2027.'
