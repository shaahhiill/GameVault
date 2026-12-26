export const site = {
  name: 'GameVault',
  /** Set this to the real address before launch. Used for the sitemap and link previews. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://gamevault.example',
  description: 'Games, consoles and PC parts from two stores in Colombo, Sri Lanka.',
  phone: '+94 123 456 789',
  email: 'vault@gamevault.com',
  /** The old site linked to Xbox's own accounts. Add GameVault's here and they appear in the footer. */
  social: [] as {label: string; href: string}[],
};

export const navigation = [
  {label: 'Games', href: '/games/'},
  {label: 'Consoles', href: '/consoles/'},
  {label: 'PC parts', href: '/pc-parts/'},
  {label: 'PC builder', href: '/pc-builder/'},
  {label: 'Upcoming', href: '/upcoming/'},
  {label: 'Stores', href: '/stores/'},
  {label: 'Help', href: '/help/'},
];
