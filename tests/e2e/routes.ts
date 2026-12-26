/** One of every kind of page. Products cover: landscape art, no art, console, part, free, unreleased, longest name. */
export const routes = [
  '/', '/games/', '/consoles/', '/pc-parts/', '/upcoming/', '/stores/', '/help/', '/saved/', '/search/?q=ryzen', '/search/?q=zzzz',
  '/pc-builder/', '/compare/', '/checkout/', '/checkout/confirmed/', '/missing/',
  '/product/zelda-breath-of-the-wild/', '/product/elden-ring/', '/product/nintendo-switch/', '/product/gskill-trident-z5-rgb-32gb/',
  '/product/pubg/', '/product/intergalactic/', '/product/uncharted-legacy-of-thieves/',
];

/** Fills the bag, saved list and last order, so those pages are tested with content. */
export const seed = () => {
  if (location.hostname !== '127.0.0.1') return; // the blocked map frame
  localStorage.setItem('gamevault:bag', JSON.stringify({'elden-ring': 2, 'gskill-trident-z5-rgb-32gb': 10}));
  localStorage.setItem('gamevault:saved', JSON.stringify(['uncharted-legacy-of-thieves', 'nvidia-geforce-rtx-4090', 'pubg']));
  // Two parts that clash, a board without a memory type, and the most products a comparison holds.
  localStorage.setItem('gamevault:build', JSON.stringify({Processors: 'amd-ryzen-9-7950x', Motherboards: 'msi-mag-z790-tomahawk-wifi', Memory: 'gskill-trident-z5-rgb-32gb'}));
  localStorage.setItem('gamevault:compare', JSON.stringify(['xbox-series-x', 'nintendo-switch', 'playstation-5-pro', 'playstation-5']));
  localStorage.setItem('gamevault:last-order', JSON.stringify({reference: 'GV-TEST01', placedAt: '2026-12-26T06:00:00.000Z', name: 'Nimal', method: 'summit', destination: '', cart: {'elden-ring': 1}}));
};
