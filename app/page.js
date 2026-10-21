import { SHOP } from '@/lib/shop';
import AnnouncementBanner from './components/AnnouncementBanner';
import ProductCatalog from './components/ProductCatalog';

export default function Home() {
  return (
    <>
      <AnnouncementBanner
        minDeliveryAmount={SHOP.delivery.minOrder}
        deliveryRadiusKm={SHOP.delivery.radiusKm}
        bulkRewardAmount={SHOP.bulkReward.minBill}
        bulkRewardGift={SHOP.bulkReward.gift}
      />
      <ProductCatalog />
    </>
  );
}
