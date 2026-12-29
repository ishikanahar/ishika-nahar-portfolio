/**
 * Public photo metadata for homepage + About.
 * Sources: Ishika-Cursor/photos.json (copied into public/photos/).
 */

export interface SitePhoto {
  src: string
  cutout?: string
  width: number
  height: number
  alt: string
  caption: string
  section: string
}

export const photos = {
  portrait: {
    src: '/photos/portrait.webp',
    /** same photograph, background removed */
    cutout: '/photos/portrait-cutout.webp',
    width: 1024,
    height: 1024,
    alt: 'Ishika smiling in a navy blazer',
    caption: 'Ishika Nahar',
    section: 'Home',
  },
  swimming: {
    src: '/photos/swimming.webp',
    width: 1024,
    height: 634,
    alt: 'Ishika swimming breaststroke toward the camera during a race',
    caption: 'I’ve been swimming for most of my life.',
    section: 'Outside the lab',
  },
  swimTeam: {
    src: '/photos/swim-team.webp',
    width: 1024,
    height: 768,
    alt: 'Swimmers in blue shirts with trophies beside the pool',
    caption: 'Poolside with my team.',
    section: 'Swimming',
  },
  houseCaptain: {
    src: '/photos/house-captain.webp',
    width: 1024,
    height: 598,
    alt: 'House captains holding colorful flags on the school field',
    caption: 'My house captain days in Kolkata.',
    section: 'School album',
  },
  sportsDay: {
    src: '/photos/sports-day.webp',
    width: 1024,
    height: 768,
    alt: 'The team gathered around a shield and trophies',
    caption: 'The year we won Sports Day.',
    section: 'School album',
  },
  designedToExpire: {
    src: '/photos/designed-to-expire.webp',
    width: 1536,
    height: 2048,
    alt: 'Ishika showing the prototype on a laptop beside the DTE poster',
    caption: 'Presenting Designed to Expire at UC San Diego.',
    section: 'Projects',
  },
  yosemite: {
    src: '/photos/yosemite.webp',
    width: 1536,
    height: 2048,
    alt: 'Ishika among wet granite boulders below a waterfall',
    caption: 'Camping in Yosemite.',
    section: 'Travel',
  },
  skiing: {
    src: '/photos/skiing.webp',
    width: 1536,
    height: 2048,
    alt: 'Ishika on skis with a snowy ridge behind her',
    caption: 'A day on skis.',
    section: 'Travel',
  },
  helicopter: {
    src: '/photos/helicopter.webp',
    width: 1536,
    height: 2048,
    alt: 'Ishika seated in a helicopter at sunset',
    caption: 'A helicopter ride in Boston.',
    section: 'Travel',
  },
} as const satisfies Record<string, SitePhoto>
