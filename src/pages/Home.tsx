import { HeroSection } from '../components/HeroSection';
import { FeatureDiscoveryStrip } from '../components/FeatureDiscoveryStrip';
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
      {/* Hero — Culinary Canvas */}
      <HeroSection />
      {/* Unified Feature Discovery Strip */}
      <FeatureDiscoveryStrip />
      {/* CraveCompass */}
      <CraveMatchSection />
      {/* SavourSmart */}
      <SmartBiteSection />
      {/* Cuisine Explorer */}
      <CuisineExplorer />
      {/* The Savour Edit */}
      <BiteStoriesSection />
      {/* Featured Restaurants */}
      <FeaturedRestaurants />
      {/* SavourTogether */}
      <BiteTogetherBanner />
      {/* Popular Dishes */}
      <PopularDishes />
    </main>
  );
}
