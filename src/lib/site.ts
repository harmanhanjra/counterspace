/** Central site configuration. Single source of truth for brand strings. */
export const SITE = {
  name: 'CounterSpace',
  tagline: 'Gear advice for kitchens under 100 square feet',
  description:
    'We measure, we test in real apartments, and we tell you what is not worth your counter space. Kitchen gear reviews for renters and small-space cooks.',
  // TODO: replace with the real production domain before launch
  url: 'https://counterspace.example.com',
  locale: 'en_US',
  twitter: '', // set when the account exists — empty renders nothing
  organizationLogo: '/logo.svg',
} as const;

export const NAV_ITEMS = [
  { label: 'Appliances', href: '/appliances/' },
  { label: 'Cookware', href: '/cookware/' },
  { label: 'Storage', href: '/storage-and-organization/' },
  { label: 'Guides', href: '/guides/' },
  { label: 'How We Test', href: '/how-we-test/' },
] as const;
