import { HeroSection } from './HeroSection.jsx';
import { TrustStrip } from './TrustStrip.jsx';
import { CategoriesShowcase } from './CategoriesShowcase.jsx';
import { FeaturedProducts } from './FeaturedProducts.jsx';
import { OffersBanner } from './OffersBanner.jsx';
import { WhyLawaMedHub } from './WhyLawaMedHub.jsx';
import './home.css';

export function LandingPage({
  categories,
  products,
  onNavigate,
  onSelectCategory,
  onInspectProduct,
  onAddToCart,
}) {
  return (
    <main className="home-page">
      <HeroSection
        onShopClick={() => onNavigate('shop')}
        onBulkClick={() => onNavigate('order')}
      />
      <TrustStrip />
      <CategoriesShowcase categories={categories} onSelectCategory={onSelectCategory} />
      <FeaturedProducts
        products={products}
        onInspectProduct={onInspectProduct}
        onAddToCart={onAddToCart}
        onViewAll={() => onNavigate('shop')}
      />
      <WhyLawaMedHub />
      <OffersBanner onBulkOrder={() => onNavigate('order')} />
    </main>
  );
}
