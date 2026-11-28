/** Site configuration (adapted from the Popular theme's config.ts, see THEME.md).
 *
 *  Every piece of text visitors read is a `{ hr, en }` pair, resolved with
 *  pick() from src/i18n. URLs, icons, flags, SOCIAL and BRAND are single
 *  values. Interface strings live in src/i18n/ui.ts.
 *
 *  Loaded by Node for tests and list-mocks: no imports, no astro:*. */

type Pair = { hr: string; en: string };
type Link = { label: Pair; href: string; feature?: Feature };

/* ── Feature flags ──
   A flag hides every link to and embed of its feature (navigation, footer,
   home sections, component checks). Routes are not flagged: to turn a
   feature off, set its flag to false and delete its route entry files
   under src/pages/ and src/pages/en/ (README lists them per feature). */
export const FEATURES = {
  events: true,
  jobs: true,
  companies: true,
  heroCarousel: true,
  blog: true,
  rss: true,
  tags: true,
  authors: true,
  talks: true,
  presentations: true,
  speakers: true,
  venues: true,
  organizers: true,
  docs: true,
  calendar: true,
  llms: true,
  stats: true,
  testimonials: true,
};
export type Feature = keyof typeof FEATURES;

export const MEETUP_URL = 'https://www.meetup.com/karlovac-developers-meetup/';
export const MEETUP_UPCOMING_URL = 'https://www.meetup.com/karlovac-developers-meetup/events/?type=upcoming';
/* Public iCalendar feed of upcoming events, read at build time (src/lib/meetup-loader.ts). */
/* The group's WhatsApp chat (invite link). */
export const WHATSAPP_URL = 'https://chat.whatsapp.com/EBJ0QDB0RVb8fuLiCdei9p';
export const MEETUP_ICAL_URL = 'https://www.meetup.com/karlovac-developers-meetup/events/ical/';
/* Past events on Meetup that have no file in src/content/events/ (49 past
   events on Meetup on 2026-11-05, 10 of them imported). Added to the
   "events hosted" stat. */
export const MEETUP_PAST_EVENTS_NOT_ON_SITE = 39;

/* ── Job wall ── */
export const JOBS_EXPIRY_DAYS = 60;
export const JOBS_PREVIEW_COUNT = 2;
/* Still a placeholder: the "post a job" button renders as a labelled mock
   with no link until this points at a real form. */
export const JOBS_FORM_URL = 'https://forms.gle/REPLACE-ME';

/* ── Companies directory and open-to-talk speakers ── */
/* Placeholders until the forms exist: the buttons render as labelled mocks. */
export const COMPANIES_FORM_URL = 'https://forms.gle/REPLACE-ME';
export const SPEAKERS_FORM_URL = 'https://forms.gle/REPLACE-ME';

/* ── Hero carousel ── */
export const HERO_INTERVAL_MS = 4000;

export const SITE: {
  title: Pair;
  tagline: Pair;
  description: Pair;
  brandName: string;
  brandSub: string;
  logo?: string;
  favicon: string;
  ogImage?: string;
  /** Site-wide banner above the header (Notice.astro); inline markdown. */
  notice?: { text: Pair; url?: string };
} = {
  title: { hr: 'Karlovac Developers', en: 'Karlovac Developers' },
  tagline: { hr: 'Karlovački meetup za programere', en: "Karlovac's developer meetup group" },
  description: {
    hr: 'Karlovac Developers je zajednica programera i tech entuzijasta iz Karlovca: susreti, predavanja, poslovi i druženje.',
    en: 'Karlovac Developers is a community of developers and tech enthusiasts in Karlovac: meetups, talks, jobs and good company.',
  },
  brandName: 'Karlovac',
  brandSub: 'Developers',
  favicon: '/favicon.svg',
  notice: {
    text: {
      hr: `**Stranica je u izradi.** Puno toga isprobavamo i sadržaj će se još jako mijenjati. Ako trebate nešto, javite nam se na [Meetupu](${MEETUP_URL}) ili u [WhatsApp grupi](${WHATSAPP_URL}).`,
      en: `**This site is under heavy development.** We are experimenting and the content will change a lot. If you need anything, reach us on [Meetup](${MEETUP_URL}) or in the [WhatsApp group](${WHATSAPP_URL}).`,
    },
  },
};

/* List pagination size. */
export const PAGINATION = { pageSize: 10 };

/* Renameable content sections (theme feature). */
export const SECTIONS_MAP = {
  authors: 'authors',
  team: 'organizers',
};

/* Re-brand the site here. Only the display font is set: the theme's
   Quantico has no Croatian letters. */
export const BRAND: Record<string, string> = {
  fontDisplay: "'Exo 2', Inter, sans-serif",
};

export const NAV: (Link & { children?: Link[] })[] = [
  {
    label: { hr: 'Događanja', en: 'Events' },
    href: '/events/',
    feature: 'events',
    children: [
      { label: { hr: 'Događanja', en: 'Events' }, href: '/events/', feature: 'events' },
      { label: { hr: 'Predavanja', en: 'Talks' }, href: '/talks/', feature: 'talks' },
      { label: { hr: 'Prezentacije', en: 'Slides' }, href: '/presentations/', feature: 'presentations' },
    ],
  },
  { label: { hr: 'Blog', en: 'Blog' }, href: '/blog/', feature: 'blog' },
  {
    label: { hr: 'Poslovi', en: 'Jobs' },
    href: '/jobs/',
    feature: 'jobs',
    children: [
      { label: { hr: 'Oglasi', en: 'Job wall' }, href: '/jobs/', feature: 'jobs' },
      { label: { hr: 'Tvrtke u regiji', en: 'Companies nearby' }, href: '/companies/', feature: 'companies' },
    ],
  },
  {
    label: { hr: 'Uključi se', en: 'Get involved' },
    href: '/get-involved/',
    children: [
      { label: { hr: 'Uključi se', en: 'Get involved' }, href: '/get-involved/' },
      { label: { hr: 'Održi predavanje', en: 'Give a talk' }, href: '/give-a-talk/' },
      { label: { hr: 'Ugosti susret', en: 'Host a meetup' }, href: '/host-a-meetup/' },
      { label: { hr: 'Unconference', en: 'Unconference' }, href: '/unconference/' },
    ],
  },
  {
    label: { hr: 'O nama', en: 'About' },
    href: '/about/',
    children: [
      { label: { hr: 'O nama', en: 'About us' }, href: '/about/' },
      { label: { hr: 'Organizatori', en: 'Organizers' }, href: '/organizers/', feature: 'organizers' },
      { label: { hr: 'Predavači', en: 'Speakers' }, href: '/speakers/', feature: 'speakers' },
      { label: { hr: 'Mjesta', en: 'Venues' }, href: '/venues/', feature: 'venues' },
      { label: { hr: 'Kodeks ponašanja', en: 'Code of Conduct' }, href: '/code-of-conduct/' },
    ],
  },
  { label: { hr: 'Priručnik', en: 'Handbook' }, href: '/handbook/', feature: 'docs' },
];

export const CTA = {
  label: { hr: 'Pridruži se', en: 'Join us' },
  url: MEETUP_URL,
  icon: 'fa-brands fa-meetup',
};

export const SOCIAL: { label: string; icon: string; url: string; feature?: Feature }[] = [
  { label: 'Meetup', icon: 'fa-brands fa-meetup', url: MEETUP_URL },
  { label: 'WhatsApp', icon: 'fa-brands fa-whatsapp', url: WHATSAPP_URL },
  { label: 'GitHub', icon: 'fa-brands fa-github', url: 'https://github.com/karlovac-developers' },
  { label: 'RSS', icon: 'fa-solid fa-rss', url: '/rss.xml', feature: 'rss' },
];

export const FOOTER: {
  tagline: Pair;
  credit: { label: string; url: string };
  columns: { title: Pair; links: Link[] }[];
} = {
  tagline: { hr: 'Karlovački meetup za programere', en: "Karlovac's developer meetup group" },
  credit: { label: 'Popular. An Astro theme by Mariatta.', url: 'https://popular.mariatta.ca/' },
  columns: [
    {
      title: { hr: 'Zajednica', en: 'Community' },
      links: [
        { label: { hr: 'O nama', en: 'About us' }, href: '/about/' },
        { label: { hr: 'Blog', en: 'Blog' }, href: '/blog/', feature: 'blog' },
        { label: { hr: 'Kodeks ponašanja', en: 'Code of Conduct' }, href: '/code-of-conduct/' },
      ],
    },
    {
      title: { hr: 'Uključi se', en: 'Get involved' },
      links: [
        { label: { hr: 'Održi predavanje', en: 'Give a talk' }, href: '/give-a-talk/' },
        { label: { hr: 'Ugosti susret', en: 'Host a meetup' }, href: '/host-a-meetup/' },
        { label: { hr: 'Unconference', en: 'Unconference' }, href: '/unconference/' },
        { label: { hr: 'Poslovi', en: 'Jobs' }, href: '/jobs/', feature: 'jobs' },
        { label: { hr: 'Tvrtke u regiji', en: 'Companies nearby' }, href: '/companies/', feature: 'companies' },
      ],
    },
    {
      title: { hr: 'Organizatori', en: 'Organizers' },
      links: [
        { label: { hr: 'Organizatori', en: 'Organizers' }, href: '/organizers/', feature: 'organizers' },
        { label: { hr: 'Priručnik', en: 'Handbook' }, href: '/handbook/', feature: 'docs' },
        { label: { hr: 'Upute za susrete', en: 'Runbooks' }, href: '/runbooks/', feature: 'docs' },
      ],
    },
  ],
};

/* Support box at the bottom of blog posts, null hides it. */
export const SUPPORT: null | {
  badge: Pair;
  text: Pair;
  ctas: { label: Pair; url: string; variant?: string }[];
} = null;

/* List-page headers. */
type SectionHead = { eyebrow: Pair; title: Pair; lead: Pair };
export const SECTIONS: Record<'blog' | 'events' | 'organizers' | 'speakers' | 'venues' | 'jobs' | 'companies' | 'presentations', SectionHead> = {
  blog: {
    eyebrow: { hr: 'Blog', en: 'Blog' },
    title: { hr: 'Blog', en: 'Blog' },
    lead: { hr: 'Osvrti i novosti iz zajednice.', en: 'Recaps and news from the community.' },
  },
  events: {
    eyebrow: { hr: 'Događanja', en: 'Events' },
    title: { hr: 'Događanja', en: 'Events' },
    lead: {
      hr: 'Nadolazeći susreti. Sva događanja su besplatna i novi ljudi su uvijek dobrodošli.',
      en: 'Upcoming gatherings. All events are free, and newcomers are always welcome.',
    },
  },
  organizers: {
    eyebrow: { hr: 'Tim', en: 'The team' },
    title: { hr: 'Organizatori', en: 'Organizers' },
    lead: {
      hr: 'Zajednicu vode volonteri. Želiš pomoći? Javi se.',
      en: 'The community is run by volunteers. Want to help? Say hi.',
    },
  },
  speakers: {
    eyebrow: { hr: 'Predavači', en: 'Speakers' },
    title: { hr: 'Predavači', en: 'Speakers' },
    lead: {
      hr: 'Svi koji su uzeli mikrofon na nekom od naših susreta.',
      en: 'Everyone who has taken the mic at one of our gatherings.',
    },
  },
  venues: {
    eyebrow: { hr: 'Mjesta', en: 'Venues' },
    title: { hr: 'Mjesta', en: 'Venues' },
    lead: { hr: 'Prostori koji nas ugošćuju.', en: 'The rooms that host us.' },
  },
  jobs: {
    eyebrow: { hr: 'Poslovi', en: 'Jobs' },
    title: { hr: 'Poslovi', en: 'Jobs' },
    lead: {
      hr: 'Pozicije koje kruže zajednicom i ljudi otvoreni za nove prilike. Iza svakog oglasa stoji netko tko poznaje posao.',
      en: 'Roles going around the community, and people open to work. Every posting is vouched for by someone who knows the work.',
    },
  },
  presentations: {
    eyebrow: { hr: 'Prezentacije', en: 'Presentations' },
    title: { hr: 'Prezentacije', en: 'Presentations' },
    lead: {
      hr: 'Slajdovi s naših susreta, najnovije prvo.',
      en: 'Slides from our meetups, newest first.',
    },
  },
  companies: {
    eyebrow: { hr: 'IT scena · 40 km oko Karlovca', en: 'IT scene · 40 km around Karlovac' },
    title: { hr: 'Tvrtke u regiji', en: 'Companies nearby' },
    lead: {
      hr: 'Tko u Karlovcu i okolici radi softver, infrastrukturu i web. Za programere koji traže posao i za tvrtke koje žele upoznati zajednicu.',
      en: 'Who builds software, infrastructure and the web in and around Karlovac. For developers looking for work and for companies that want to meet the community.',
    },
  },
};

type Cta = { label: Pair; url: string; icon?: string; variant?: string };

export const HOME: {
  hero: { eyebrow?: Pair; title: Pair; lead: Pair; ctas: Cta[] };
  stats: { value: string | Pair; label: Pair; mock?: boolean }[];
  featuresHead: { eyebrow?: Pair; title: Pair; lead?: Pair };
  features: { icon: string; title: Pair; body: Pair }[];
  testimonialsHead: { eyebrow?: Pair; title: Pair; lead?: Pair };
  testimonials: { quote: Pair; name: string; role: Pair; photo?: string; mock?: boolean }[];
  getInvolved: { eyebrow?: Pair; title: Pair; lead: Pair; ctas: Cta[] };
} = {
  hero: {
    title: { hr: 'Karlovac Developers', en: 'Karlovac Developers' },
    lead: { hr: 'Karlovački meetup za programere', en: "Karlovac's developer meetup group" },
    ctas: [
      { label: { hr: '🎉 Pridruži se Meetupu', en: '🎉 Join the Meetup' }, url: MEETUP_URL, variant: 'primary' },
      { label: { hr: '📅 Sljedeći događaj', en: '📅 Next Event' }, url: MEETUP_UPCOMING_URL, variant: 'outline' },
    ],
  },
  /* @pastEventCount resolves at build time to the number of real past
     events, plus MEETUP_PAST_EVENTS_NOT_ON_SITE. Members: 221 on Meetup on
     2026-11-05. */
  stats: [
    { value: '@pastEventCount', label: { hr: 'održanih susreta', en: 'events hosted' } },
    { value: '2017', label: { hr: 'osnovano', en: 'founded' } },
    { value: '200+', label: { hr: 'članova na Meetupu', en: 'members on Meetup' } },
    { value: { hr: 'Besplatno', en: 'Free' }, label: { hr: 'ulaz', en: 'to attend' } },
  ],
  featuresHead: { title: { hr: 'Što radimo', en: 'What we do' } },
  features: [
    {
      icon: 'fa-solid fa-people-group',
      title: { hr: 'Što je Karlovac Developers?', en: "What's Karlovac Developers?" },
      body: {
        hr: 'Karlovac Developers je opušten meetup koji vodi zajednica programera i tech entuzijasta u Karlovcu.',
        en: 'Karlovac Developers is a casual, community-run meetup group for developers and tech enthusiasts in Karlovac.',
      },
    },
    {
      icon: 'fa-solid fa-user-plus',
      title: { hr: 'Pridruži nam se', en: 'Join Us' },
      body: {
        hr: 'Redovito se okupljamo kako bismo popričali, podijelili znanje i uživali u društvu. Svrati na sljedeći Meetup i vidi o čemu se radi!',
        en: "We meet regularly to chat, share knowledge, and enjoy each other's company. Drop by our next Meetup to see what it's all about!",
      },
    },
    {
      icon: 'fa-solid fa-building',
      title: { hr: 'Ugosti meetup', en: 'Host a Meetup' },
      body: {
        hr: 'Želiš ugostiti Karlovac Developers meetup u svom prostoru?',
        en: 'Want to host a Karlovac Developers meetup at your space?',
      },
    },
  ],
  testimonialsHead: { title: { hr: 'Što kažu članovi', en: 'What members say' } },
  testimonials: [
    {
      quote: {
        hr: 'Došla sam na prvi susret ne poznajući nikoga, a otišla s tri nova projekta i pet novih prijatelja.',
        en: 'I came to my first meetup knowing nobody and left with three new projects and five new friends.',
      },
      name: 'Iva Primjer',
      role: { hr: 'članica', en: 'member' },
      mock: true,
    },
    {
      quote: {
        hr: 'Najbolje mjesto u Karlovcu za čuti što drugi zapravo rade, bez prodajnih prezentacija.',
        en: 'The best place in Karlovac to hear what people actually build, with no sales pitches.',
      },
      name: 'Luka Primjer',
      role: { hr: 'član', en: 'member' },
      mock: true,
    },
  ],
  getInvolved: {
    title: { hr: 'Ima mjesta za svakoga', en: "There's a place for everyone" },
    lead: { hr: 'Održi predavanje, ugosti susret ili samo dođi.', en: 'Give a talk, host a meetup, or just show up.' },
    ctas: [
      { label: { hr: 'Održi predavanje', en: 'Give a talk' }, url: '/give-a-talk/', variant: 'primary' },
      { label: { hr: 'Ugosti susret', en: 'Host a meetup' }, url: '/host-a-meetup/', variant: 'outline' },
      { label: { hr: 'Unconference', en: 'Unconference' }, url: '/unconference/', variant: 'outline' },
    ],
  },
};

/** True when `feature` is unset or its flag is on. */
export function isOn(feature?: Feature): boolean {
  return !feature || FEATURES[feature];
}
