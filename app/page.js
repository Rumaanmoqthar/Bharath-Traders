import AnnouncementBanner from './components/AnnouncementBanner';
import ProductCatalog from './components/ProductCatalog';

export default function Home() {
  return (
    <>
      {/* 2. Announcement Banner */}
      <AnnouncementBanner 
        minDeliveryAmount={5000} 
        deliveryRadiusKm={10} 
        bulkRewardAmount={50000} 
      />

      {/* 3. Product Catalog (Category Sidebar + Brand Tabs + Grid) */}
      <ProductCatalog />
    </>
  );
}
