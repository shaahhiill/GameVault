/**
 * The whole catalogue. To add a product, add one entry here and one image in
 * assets/originals/, then run `npm run images`.
 *
 * Prices are whole Sri Lankan rupees. `estimate` marks a price that was not on
 * the original GameVault site. Each one says where it came from. Review these
 * before taking real orders.
 */
export const categories = ['game', 'console', 'part'] as const;
export type Category = (typeof categories)[number];

export const platforms = ['PlayStation 5', 'PlayStation 4', 'Xbox', 'Nintendo Switch', 'PC'] as const;
export type Platform = (typeof platforms)[number];

export const genres = ['Action', 'Adventure', 'RPG', 'Shooter', 'Racing', 'Sports'] as const;
export type Genre = (typeof genres)[number];

export const partTypes = ['Processors', 'Graphics cards', 'Motherboards', 'Memory', 'Storage'] as const;
export type PartType = (typeof partTypes)[number];

type Base = {
  slug: string;
  name: string;
  /** null when the item cannot be bought (free to play, or not released yet). */
  price: number | null;
  estimate?: string;
  summary: string;
  /** Key in images.json. */
  image: string;
};

export type Game = Base & {
  category: 'game';
  genres: Genre[];
  platforms: Platform[];
  /** ISO date, or null while the publisher has not announced one. */
  released: string | null;
  freeToPlay?: boolean;
  bestSeller?: boolean;
  /** Key in images.json of landscape artwork. */
  art?: string;
};

type Specs = [label: string, value: string][];

export type Console = Base & {category: 'console'; brand: 'Xbox' | 'PlayStation' | 'Nintendo'; specs: Specs};

export type Part = Base & {category: 'part'; type: PartType; brand: string; specs: Specs};

export type Product = Game | Console | Part;

const NO_LISTING = 'No local listing found. Set from similar titles, December 2026';
const PS5: Platform = 'PlayStation 5';
const PS4: Platform = 'PlayStation 4';
const SWITCH: Platform = 'Nintendo Switch';

const games: Omit<Game, 'category'>[] = [
  {slug: 'grand-theft-auto-vi', name: 'Grand Theft Auto VI', price: 29900, estimate: 'MO.lk lists Rs 29,999; GAME INK Rs 27,470; December 2026. Local copies are often a download code in a box', released: '2026-11-19', genres: ['Action', 'Adventure'], platforms: [PS5, 'Xbox'], image: 'covers/grand-theft-auto-vi', summary: 'Jason and Lucia against the state of Leonida, in Rockstar’s return to Vice City.'},
  {slug: 'grand-theft-auto-v', name: 'Grand Theft Auto V', price: 9500, released: '2013-09-17', genres: ['Action', 'Shooter'], platforms: [PS5, PS4, 'Xbox', 'PC'], image: 'covers/grand-theft-auto-v', art: 'art/grand-theft-auto-v', bestSeller: true, summary: 'An open-world game by Rockstar Games, featuring heists, missions and exploration in Los Santos.'},
  {slug: 'red-dead-redemption-2', name: 'Red Dead Redemption 2', price: 10500, released: '2018-10-26', genres: ['Action', 'Adventure', 'Shooter'], platforms: [PS4, 'Xbox', 'PC'], image: 'covers/red-dead-redemption-2', art: 'art/red-dead-redemption-2', bestSeller: true, summary: 'An open-world game by Rockstar Games, set in the Wild West, featuring epic adventures and stunning landscapes.'},
  {slug: 'cyberpunk-2077', name: 'Cyberpunk 2077', price: 15000, released: '2020-12-10', genres: ['RPG', 'Shooter'], platforms: [PS5, PS4, 'Xbox', 'PC'], image: 'covers/cyberpunk-2077', art: 'art/cyberpunk-2077', bestSeller: true, summary: 'An open-world RPG by CD Projekt Red, set in Night City, with futuristic adventures and immersive storytelling.'},
  {slug: 'call-of-duty-black-ops-6', name: 'Call of Duty: Black Ops 6', price: 12000, released: '2024-10-25', genres: ['Shooter'], platforms: [PS5, PS4, 'Xbox', 'PC'], image: 'portrait/call-of-duty-black-ops-6', art: 'art/call-of-duty-black-ops-6', summary: 'A fast-paced shooter with intense combat, multiplayer modes and gripping missions.'},
  {slug: 'forza-horizon-5', name: 'Forza Horizon 5', price: 14500, released: '2021-11-09', genres: ['Racing'], platforms: [PS5, 'Xbox', 'PC'], image: 'portrait/forza-horizon-5', art: 'art/forza-horizon-5', summary: 'An open-world racing game set in Mexico, featuring stunning landscapes and diverse cars.'},
  {slug: 'uncharted-legacy-of-thieves', name: 'Uncharted: Legacy of Thieves Collection', price: 11000, released: '2022-01-28', genres: ['Action', 'Adventure'], platforms: [PS5, 'PC'], image: 'portrait/uncharted-legacy-of-thieves', art: 'art/uncharted-legacy-of-thieves', summary: 'A remastered pair of treasure hunts with Nathan Drake and Chloe Frazer.'},
  {slug: 'spider-man-2', name: 'Marvel’s Spider-Man 2', price: 15000, released: '2023-10-20', genres: ['Action', 'Adventure'], platforms: [PS5, 'PC'], image: 'covers/spider-man-2', art: 'art/spider-man-2', summary: 'An action-adventure by Insomniac Games. Peter Parker and Miles Morales fight to save New York.'},
  {slug: 'nba-2k25', name: 'NBA 2K25', price: 14500, released: '2024-09-06', genres: ['Sports'], platforms: [PS5, PS4, 'Xbox', SWITCH, 'PC'], image: 'covers/nba-2k25', art: 'art/nba-2k25', summary: 'A basketball simulation with realistic gameplay, updated rosters and immersive modes.'},
  {slug: 'watch-dogs-2', name: 'Watch Dogs 2', price: 12500, released: '2016-11-15', genres: ['Action', 'Adventure'], platforms: [PS4, 'Xbox', 'PC'], image: 'covers/watch-dogs-2', art: 'art/watch-dogs-2', summary: 'An open-world game set in San Francisco, where hacker Marcus Holloway takes down corrupt systems.'},
  {slug: 'gran-turismo-7', name: 'Gran Turismo 7', price: 17000, released: '2022-03-04', genres: ['Racing', 'Sports'], platforms: [PS5, PS4], image: 'covers/gran-turismo-7', art: 'art/gran-turismo-7', summary: 'A realistic racing game with a wide range of cars, detailed tracks and immersive driving.'},
  {slug: 'zelda-breath-of-the-wild', name: 'The Legend of Zelda: Breath of the Wild', price: 9500, released: '2017-03-03', genres: ['Action', 'Adventure'], platforms: [SWITCH], image: 'portrait/zelda-breath-of-the-wild', art: 'art/zelda-breath-of-the-wild', summary: 'An open-world adventure. Explore Hyrule, solve puzzles and battle enemies to save Princess Zelda.'},
  {slug: 'black-myth-wukong', name: 'Black Myth: Wukong', price: 18900, estimate: 'Tryaksh lists Rs 18,888; iDealz Rs 20,589; December 2026', released: '2024-08-20', genres: ['Action', 'RPG'], platforms: [PS5, 'Xbox', 'PC'], image: 'covers/black-myth-wukong', summary: 'An action RPG from Game Science, drawn from the Chinese classic Journey to the West.'},
  {slug: 'elden-ring', name: 'Elden Ring', price: 16500, estimate: 'Used copies at Rs 14,000 on ikman.lk, December 2026. Raised for a new copy', released: '2022-02-25', genres: ['Action', 'RPG'], platforms: [PS5, PS4, 'Xbox', 'PC'], image: 'covers/elden-ring', summary: 'FromSoftware’s open-world action RPG, set across the Lands Between.'},
  {slug: 'nba-2k24', name: 'NBA 2K24', price: 8500, estimate: NO_LISTING, released: '2023-09-08', genres: ['Sports'], platforms: [PS5, PS4, 'Xbox', SWITCH, 'PC'], image: 'covers/nba-2k24', summary: 'The Kobe Bryant edition of the basketball series, with Mamba Moments to replay.'},
  {slug: 'titanfall-2', name: 'Titanfall 2', price: 6900, estimate: NO_LISTING, released: '2016-10-28', genres: ['Shooter'], platforms: [PS4, 'Xbox', 'PC'], image: 'covers/titanfall-2', summary: 'Respawn’s shooter pairs a rifleman with a Titan in a single-player campaign and online matches.'},
  {slug: 'gears-5', name: 'Gears 5', price: 7900, estimate: NO_LISTING, released: '2019-09-10', genres: ['Action', 'Shooter'], platforms: ['Xbox', 'PC'], image: 'covers/gears-5', summary: 'Kait Diaz leads the campaign in The Coalition’s third-person shooter.'},
  {slug: 'minecraft', name: 'Minecraft', price: 8900, estimate: NO_LISTING, released: '2011-11-18', genres: ['Adventure'], platforms: [PS4, 'Xbox', SWITCH, 'PC'], image: 'covers/minecraft', bestSeller: true, summary: 'Mine, craft and build in a world made of blocks, alone or with friends.'},
  {slug: 'pubg', name: 'PUBG: Battlegrounds', price: null, freeToPlay: true, released: '2017-12-20', genres: ['Shooter'], platforms: [PS5, PS4, 'Xbox', 'PC'], image: 'covers/pubg', bestSeller: true, summary: 'The battle royale that starts with a parachute jump. Free to play since January 2022.'},
  {slug: 'witcher-3', name: 'The Witcher 3: Wild Hunt', price: 7500, estimate: 'Tryaksh lists Rs 7,488 (PS4). The listing is old', released: '2015-05-19', genres: ['RPG', 'Adventure'], platforms: [PS5, PS4, 'Xbox', SWITCH, 'PC'], image: 'covers/witcher-3', bestSeller: true, summary: 'Geralt of Rivia searches a war-torn open world for Ciri, in CD Projekt Red’s RPG.'},
  {slug: 'call-of-duty-modern-warfare', name: 'Call of Duty: Modern Warfare', price: 10500, estimate: NO_LISTING, released: '2019-10-25', genres: ['Shooter'], platforms: [PS4, 'Xbox', 'PC'], image: 'covers/call-of-duty-modern-warfare', bestSeller: true, summary: 'Captain Price returns in the 2019 reimagining of the series.'},
  {slug: 'far-cry-6', name: 'Far Cry 6', price: 10900, estimate: 'Daraz lists Rs 11,050; Raesl Rs 10,000 (PS4), December 2026', released: '2021-10-07', genres: ['Action', 'Shooter'], platforms: [PS5, PS4, 'Xbox', 'PC'], image: 'covers/far-cry-6', bestSeller: true, summary: 'Join a guerrilla uprising against Antón Castillo on the island of Yara.'},
  {slug: 'need-for-speed-heat', name: 'Need for Speed Heat', price: 8500, estimate: NO_LISTING, released: '2019-11-08', genres: ['Racing'], platforms: [PS4, 'Xbox', 'PC'], image: 'covers/need-for-speed-heat', bestSeller: true, summary: 'Sanctioned races by day, illegal street races by night, in Palm City.'},
  {slug: 'assassins-creed-shadows', name: 'Assassin’s Creed Shadows', price: 15900, estimate: 'Tryaksh lists Rs 15,888; Trustedge Rs 14,000, December 2026', released: '2025-03-20', genres: ['Action', 'RPG'], platforms: [PS5, 'Xbox', 'PC'], image: 'covers/assassins-creed-shadows', summary: 'Play as Naoe the shinobi and Yasuke the samurai in feudal Japan.'},
  {slug: 'atomfall', name: 'Atomfall', price: 14500, estimate: NO_LISTING, released: '2025-03-27', genres: ['Action', 'Adventure'], platforms: [PS5, PS4, 'Xbox', 'PC'], image: 'covers/atomfall', summary: 'Survive a quarantined Lake District, years after the Windscale disaster.'},
  {slug: 'doom-the-dark-ages', name: 'Doom: The Dark Ages', price: 19500, estimate: NO_LISTING, released: '2025-05-15', genres: ['Shooter'], platforms: [PS5, 'Xbox', 'PC'], image: 'covers/doom-the-dark-ages', summary: 'The Slayer’s medieval war against Hell, fought with a shield saw.'},
  {slug: 'death-stranding-2', name: 'Death Stranding 2: On the Beach', price: 22800, estimate: '37left.lk lists Rs 22,800; Ubuy Rs 25,001, December 2026', released: '2025-06-26', genres: ['Action', 'Adventure'], platforms: [PS5, 'PC'], image: 'covers/death-stranding-2', summary: 'Sam Porter Bridges sets out again, in Kojima Productions’ sequel.'},
  {slug: 'lost-soul-aside', name: 'Lost Soul Aside', price: 17900, estimate: NO_LISTING, released: '2025-08-29', genres: ['Action', 'RPG'], platforms: [PS5, 'PC'], image: 'covers/lost-soul-aside', summary: 'Kaser fights to save his sister, with the dragon Arena at his side.'},
  {slug: 'hell-is-us', name: 'Hell is Us', price: 15500, estimate: NO_LISTING, released: '2025-09-04', genres: ['Action', 'Adventure'], platforms: [PS5, 'Xbox', 'PC'], image: 'covers/hell-is-us', summary: 'Explore a country at civil war with no map and no quest markers.'},
  {slug: 'bloodlines-2', name: 'Vampire: The Masquerade – Bloodlines 2', price: 17500, estimate: NO_LISTING, released: '2025-10-21', genres: ['Action', 'RPG'], platforms: [PS5, 'Xbox', 'PC'], image: 'covers/bloodlines-2', summary: 'Wake as an elder vampire in the snow and politics of Seattle.'},
  {slug: 'intergalactic', name: 'Intergalactic: The Heretic Prophet', price: null, released: null, genres: ['Action', 'Adventure'], platforms: [PS5], image: 'covers/intergalactic', summary: 'Naughty Dog’s new world. Bounty hunter Jordan A. Mun is stranded on the planet Sempiria.'},
];

/** From xbox.com, playstation.com and nintendo.com, December 2026. Storage lists every edition the maker sells. */
const consoleSpecs = (resolution: string, frameRate: string | null, storage: string, media: string, portable: string): Specs => [
  ['Highest resolution', resolution],
  ...(frameRate ? ([['Frame rate', frameRate]] as Specs) : []),
  ['Storage, by edition', storage],
  ['Games come on', media],
  ['Play away from a TV', portable],
];

const consoles: Omit<Console, 'category'>[] = [
  {slug: 'xbox-series-x', name: 'Xbox Series X', brand: 'Xbox', price: 180500, image: 'hardware/xbox-series-x', summary: 'The fastest, most powerful Xbox ever.', specs: consoleSpecs('4K', 'Up to 120 fps', '1 TB or 2 TB', 'Discs and downloads. The Digital Edition has no disc drive', 'No')},
  {slug: 'xbox-series-s', name: 'Xbox Series S', brand: 'Xbox', price: 118000, image: 'hardware/xbox-series-s', summary: 'The best value in gaming.', specs: consoleSpecs('1440p', 'Up to 120 fps', '512 GB or 1 TB', 'Downloads only', 'No')},
  {slug: 'playstation-5-pro', name: 'PlayStation 5 Pro', brand: 'PlayStation', price: 180000, image: 'hardware/playstation-5-pro', summary: 'The pinnacle of PlayStation performance.', specs: consoleSpecs('4K', 'Up to 120 fps', '2 TB', 'Downloads. The disc drive is sold separately', 'No')},
  {slug: 'playstation-5', name: 'PlayStation 5', brand: 'PlayStation', price: 160000, image: 'hardware/playstation-5', summary: 'The ultimate balance of power and performance.', specs: consoleSpecs('4K', 'Up to 120 fps', '825 GB or 1 TB', 'Discs and downloads. The Digital Edition has no disc drive', 'No')},
  {slug: 'nintendo-switch', name: 'Nintendo Switch', brand: 'Nintendo', price: 84900, image: 'hardware/nintendo-switch', summary: 'Gaming without limits, anywhere you go.', specs: consoleSpecs('1080p on a TV, 720p on its own screen', null, '32 GB, plus a microSD card', 'Game cards and downloads', 'Yes, on a 6.2-inch screen')},
];

type PartEntry = [slug: string, name: string, brand: string, price: number, summary: string, specs: Part['specs']];

const cpu = (cores: string, threads: string, boost: string, socket: string, graphics = 'Yes'): Part['specs'] => [['Cores', cores], ['Threads', threads], ['Maximum boost', boost], ['Socket', socket], ['Built-in graphics', graphics]];
const gpu = (memory: string, brandLine: string): Part['specs'] => [['Memory', memory], ['Series', brandLine], ['Interface', 'PCIe 4.0']];
const board = (socket: string, chipset: string, form: string, memory?: string): Part['specs'] => [['Socket', socket], ['Chipset', chipset], ['Form factor', form], ...(memory ? ([['Memory', memory]] as Part['specs']) : [])];
const ram = (capacity: string, kind: string, speed: string): Part['specs'] => [['Capacity', capacity], ['Type', kind], ['Speed', speed]];
const ssd = (capacity: string): Part['specs'] => [['Capacity', capacity], ['Type', 'NVMe SSD'], ['Form factor', 'M.2 2280'], ['Interface', 'PCIe 4.0 x4']];
const hdd = (capacity: string): Part['specs'] => [['Capacity', capacity], ['Type', 'Hard drive'], ['Form factor', '3.5 inch'], ['Speed', '7200 RPM'], ['Interface', 'SATA']];

const partEntries: Record<PartType, PartEntry[]> = {
  Processors: [
    ['amd-ryzen-9-7950x', 'AMD Ryzen 9 7950X', 'AMD', 115000, 'Sixteen cores for heavy multitasking, streaming and rendering.', cpu('16', '32', '5.7 GHz', 'AM5')],
    ['intel-core-i9-13900k', 'Intel Core i9-13900K', 'Intel', 125000, 'Unlocked 13th-generation flagship with 24 cores.', cpu('24 (8 performance, 16 efficient)', '32', '5.8 GHz', 'LGA 1700')],
    ['amd-ryzen-7-7800x3d', 'AMD Ryzen 7 7800X3D', 'AMD', 98000, 'Eight cores with 3D V-Cache, built for gaming.', cpu('8', '16', '5.0 GHz', 'AM5')],
    ['intel-core-i7-13700k', 'Intel Core i7-13700K', 'Intel', 89000, 'Unlocked 13th-generation processor with 16 cores.', cpu('16 (8 performance, 8 efficient)', '24', '5.4 GHz', 'LGA 1700')],
    ['amd-ryzen-5-7600', 'AMD Ryzen 5 7600', 'AMD', 62000, 'Six cores for a first AM5 build, with a cooler in the box.', cpu('6', '12', '5.1 GHz', 'AM5')],
    ['intel-core-i5-13400f', 'Intel Core i5-13400F', 'Intel', 52000, 'Ten cores for a mid-range build. Needs a separate graphics card.', cpu('10 (6 performance, 4 efficient)', '16', '4.6 GHz', 'LGA 1700', 'No')],
  ],
  'Graphics cards': [
    ['nvidia-geforce-rtx-4090', 'NVIDIA GeForce RTX 4090', 'NVIDIA', 595000, 'The top of the RTX 40 series, for 4K with everything on.', gpu('24 GB GDDR6X', 'GeForce RTX 40')],
    ['nvidia-geforce-rtx-4080', 'NVIDIA GeForce RTX 4080', 'NVIDIA', 460000, 'High-refresh 4K with ray tracing and DLSS 3.', gpu('16 GB GDDR6X', 'GeForce RTX 40')],
    ['nvidia-geforce-rtx-4070-super', 'NVIDIA GeForce RTX 4070 Super', 'NVIDIA', 320000, 'A strong match for 1440p monitors.', gpu('12 GB GDDR6X', 'GeForce RTX 40')],
    ['amd-radeon-rx-7900-xt', 'AMD Radeon RX 7900 XT', 'AMD', 280000, 'Plenty of memory for 1440p and 4K.', gpu('20 GB GDDR6', 'Radeon RX 7000')],
    ['intel-arc-a770-16gb', 'Intel Arc A770 16GB', 'Intel', 165000, 'Intel’s Arc card with 16 GB of memory.', gpu('16 GB GDDR6', 'Intel Arc A')],
    ['nvidia-geforce-rtx-4060-ti', 'NVIDIA GeForce RTX 4060 Ti', 'NVIDIA', 195000, 'Compact and efficient for 1080p and 1440p.', gpu('GDDR6', 'GeForce RTX 40')],
  ],
  Motherboards: [
    ['asus-rog-crosshair-x670e-hero', 'ASUS ROG Crosshair X670E Hero', 'ASUS', 185000, 'Top-tier AM5 board for overclocking and fast storage.', board('AM5', 'AMD X670E', 'ATX', 'DDR5')],
    ['msi-mag-z790-tomahawk-wifi', 'MSI MAG Z790 Tomahawk WiFi', 'MSI', 130000, 'Unlocked Intel board with built-in Wi-Fi.', board('LGA 1700', 'Intel Z790', 'ATX')],
    ['gigabyte-b650-aorus-elite-ax', 'Gigabyte B650 AORUS Elite AX', 'Gigabyte', 89000, 'A well-equipped AM5 board with Wi-Fi.', board('AM5', 'AMD B650', 'ATX', 'DDR5')],
    ['asrock-b760-pro-rs', 'ASRock B760 Pro RS DDR5', 'ASRock', 74000, 'A clean white and silver board for Intel builds.', board('LGA 1700', 'Intel B760', 'ATX', 'DDR5')],
    ['asus-tuf-gaming-b550-plus', 'ASUS TUF Gaming B550-PLUS', 'ASUS', 59000, 'A sturdy AM4 board with PCIe 4.0.', board('AM4', 'AMD B550', 'ATX', 'DDR4')],
    ['msi-a520m-a-pro', 'MSI A520M-A PRO', 'MSI', 32000, 'A compact AM4 board for budget builds.', board('AM4', 'AMD A520', 'Micro-ATX', 'DDR4')],
  ],
  Memory: [
    ['corsair-vengeance-32gb-ddr5', 'Corsair Vengeance 32GB (2x16GB) DDR5 6000MHz', 'Corsair', 64000, 'A fast DDR5 pair with RGB lighting.', ram('32 GB (2 x 16 GB)', 'DDR5', '6000 MHz')],
    ['gskill-trident-z5-rgb-32gb', 'G.Skill Trident Z5 RGB 32GB (2x16GB) DDR5 6400MHz', 'G.Skill', 78000, 'High-speed DDR5 with a full-length light bar.', ram('32 GB (2 x 16 GB)', 'DDR5', '6400 MHz')],
    ['kingston-fury-beast-16gb-ddr4', 'Kingston Fury Beast 16GB DDR4 3200MHz', 'Kingston', 19500, 'Dependable DDR4 for AM4 and older Intel boards.', ram('16 GB', 'DDR4', '3200 MHz')],
    ['teamgroup-t-force-delta-16gb-ddr4', 'TeamGroup T-Force Delta RGB 16GB DDR4 3600MHz', 'TeamGroup', 22000, 'Bright RGB and a quick 3600MHz rating.', ram('16 GB', 'DDR4', '3600 MHz')],
  ],
  Storage: [
    ['samsung-990-pro-1tb', 'Samsung 990 Pro 1TB NVMe SSD', 'Samsung', 52000, 'One of the fastest PCIe 4.0 drives, for games and large files.', ssd('1 TB')],
    ['crucial-p5-plus-1tb', 'Crucial P5 Plus 1TB Gen4 NVMe', 'Crucial', 39000, 'Quick Gen4 storage at a sensible price.', ssd('1 TB')],
    ['sabrent-rocket-4-plus-2tb', 'Sabrent Rocket 4 Plus 2TB Gen4 NVMe', 'Sabrent', 75000, 'Two terabytes of fast Gen4 storage.', ssd('2 TB')],
    ['adata-xpg-gammix-s70-blade-1tb', 'ADATA XPG GAMMIX S70 Blade 1TB', 'ADATA', 42000, 'A slim Gen4 drive that fits laptops and consoles.', ssd('1 TB')],
    ['kingston-nv2-1tb', 'Kingston NV2 1TB Gen4 NVMe SSD', 'Kingston', 36000, 'An easy step up from a hard drive.', ssd('1 TB')],
    ['wd-blue-1tb', 'Western Digital Blue 1TB 7200 RPM HDD', 'Western Digital', 13000, 'Everyday storage for documents, photos and older games.', hdd('1 TB')],
    ['seagate-barracuda-2tb', 'Seagate Barracuda 2TB 7200 RPM HDD', 'Seagate', 19000, 'Two terabytes for a large game library.', hdd('2 TB')],
    ['toshiba-p300-2tb', 'Toshiba P300 2TB 7200 RPM HDD', 'Toshiba', 17500, 'Low-cost bulk storage for a desktop PC.', hdd('2 TB')],
  ],
};

export const products: Product[] = [
  ...games.map((game): Game => ({...game, category: 'game'})),
  ...consoles.map((item): Console => ({...item, category: 'console'})),
  ...partTypes.flatMap((type) =>
    partEntries[type].map(([slug, name, brand, price, summary, specs]): Part => ({
      category: 'part', slug, name, brand, price, type, summary, specs, image: `hardware/${slug}`,
    })),
  ),
];
