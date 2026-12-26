import {ShieldHero, type HeroGame} from '@/components/home/ShieldHero';
import {BestSellers, Consoles, Parts, Stores, Testimonials} from '@/components/home/Sections';
import {games} from '@/lib/catalogue';

const heroSlugs = ['spider-man-2', 'cyberpunk-2077', 'forza-horizon-5', 'zelda-breath-of-the-wild', 'call-of-duty-black-ops-6'];

const heroGames = heroSlugs.flatMap((slug): HeroGame[] => {
  const game = games.find((item) => item.slug === slug);
  return game ? [{slug, name: game.name, game, image: `portrait/${slug}`}] : [];
});

export default function HomePage() {
  return (
    <>
      <ShieldHero games={heroGames} />
      <BestSellers />
      <Consoles />
      <Parts />
      <Testimonials />
      <Stores />
    </>
  );
}
