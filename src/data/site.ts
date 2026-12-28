export const site = {
  name: 'Fathermore',
  title: 'Fathermore — Independent app developer',
  description:
    'Fathermore is an independent app developer run by Kenniko Okta Putra in Surabaya, Indonesia. Maker of Deenote and PikoPix.',
  url: 'https://fathermore.deenote.app',
  email: 'kenfathermore@gmail.com',
  founder: 'Kenniko Okta Putra',
  locality: 'Surabaya, Indonesia',
  countryCode: 'ID',
  year: 2026,
  github: 'https://github.com/thefathermore',
  notes: 'https://fathermore.vercel.app',
  privacyUpdated: '28 December 2026',
} as const;

export const apps = [
  {
    name: 'Deenote',
    href: 'https://deenote.app',
    linkLabel: 'Open Deenote',
    description:
      'A guided Islamic reflection journal. One source at a time, Qur’an, doa, Asmaul Husna or gratitude, one question at a time, and a short private note. Less choice. More reflection.',
    note: 'Live web app, soft-launched 1 November 2026.',
  },
  {
    name: 'PikoPix',
    href: 'https://pikopix-privacy.vercel.app',
    linkLabel: 'PikoPix privacy',
    description:
      'A parent-managed, fully offline photo and video gallery for children. A parent picks the folders a child may see; the original files are never changed, moved or uploaded. Little photos. Big memories.',
    note: 'Android app.',
  },
] as const;
