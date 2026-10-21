import { SHOP } from '@/lib/shop';
import AnnouncementBanner from './components/AnnouncementBanner';
import ProductCatalog from './components/ProductCatalog';
import Terms from './components/Terms';

export default function Home() {
  return (
    <>
      <AnnouncementBanner
        sameDayCutoff={SHOP.delivery.sameDayCutoff}
        bulkRewardAmount={SHOP.bulkReward.minBill}
        bulkRewardGift={SHOP.bulkReward.gift}
      />
      <ProductCatalog />
      <Terms />
    </>
  );
}
