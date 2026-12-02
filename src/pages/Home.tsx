import { HeroSection } from '../components/HeroSection';
import { CraveMatchSection } from '../components/CraveMatchSection';
import { SmartBiteSection } from '../components/SmartBiteSection';
import { CuisineExplorer } from '../components/CuisineExplorer';
import { BiteStoriesSection } from '../components/BiteStoriesSection';
import { FeaturedRestaurants } from '../components/FeaturedRestaurants';
import { BiteTogetherBanner } from '../components/BiteTogetherBanner';
import { PopularDishes } from '../components/PopularDishes';

export function Home() {
  return (
    <main>
      {/* 2. Hero */}
      <HeroSection />
      {/* 3. CraveMatch */}
      <CraveMatchSection />
      {/* 4. SmartBite */}
      <SmartBiteSection />
      {/* 5. Cuisine Explorer */}
      <CuisineExplorer />
      {/* 6. BiteStories */}
      <BiteStoriesSection />
      {/* 7. Featured Restaurants */}
      <FeaturedRestaurants />
      {/* 8. BiteTogether */}
      <BiteTogetherBanner />
      {/* 9. Popular Dishes */}
      <PopularDishes />
    </main>
  );
}
