export type Store = {
  id: 'horizon' | 'summit';
  name: string;
  address: string;
  image: string;
  about: string;
  weekdays: string;
  saturday: string;
  map: string;
};

export const stores: Store[] = [
  {
    id: 'horizon',
    name: 'GameVault Horizon',
    address: 'Union Place, Colombo\u00a02',
    image: 'stores/gamevault-horizon',
    about: 'The latest consoles, games across every genre and a wide range of accessories. Casual or committed, you can plan a full setup here.',
    weekdays: '10 a.m. to 9 p.m.',
    saturday: '10 a.m. to 3 p.m.',
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d351.92307567994953!2d79.85110445426957!3d6.911688756124318!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25942865f1bfb%3A0x141db277b60011d8!2sLiberty%20Plaza!5e0!3m2!1sen!2slk!4v1736996948770!5m2!1sen!2slk',
  },
  {
    id: 'summit',
    name: 'GameVault Summit',
    address: 'Horton Place, Colombo\u00a07',
    image: 'stores/gamevault-summit',
    about: 'A curated selection of games, next-generation consoles, high-performance PCs and premium accessories.',
    weekdays: '10 a.m. to 12 p.m.',
    saturday: '10 a.m. to 3 p.m.',
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d657.7042584854013!2d79.85494590196517!3d6.8933820727578015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25bde85d9645f%3A0xea1ae792f1aaf0e1!2sUnity%20Plaza!5e0!3m2!1sen!2slk!4v1737043913861!5m2!1sen!2slk',
  },
];
