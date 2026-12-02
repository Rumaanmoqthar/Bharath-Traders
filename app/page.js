import { SHOP } from '@/lib/shop';
import AnnouncementBanner from './components/AnnouncementBanner';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';

export default function Home() {
  return (
    <>
      <AnnouncementBanner
        sameDayCutoff={SHOP.delivery.sameDayCutoff}
        bulkRewardAmount={SHOP.bulkReward.minBill}
        bulkRewardGift={SHOP.bulkReward.gift}
      />
      <Hero />
      <ProductCatalog />
    </>
  );
}
