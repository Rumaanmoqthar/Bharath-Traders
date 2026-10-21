import { formatRupees } from "@/lib/format";
import { TruckIcon, GiftIcon } from "./Icons";

export default function AnnouncementBanner({
  minDeliveryAmount = 5000,
  deliveryRadiusKm = 10,
  bulkRewardAmount = 50000,
  bulkRewardGift = "Free branded T-shirt & cap",
}) {
  return (
    <div className="bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-center gap-x-8 gap-y-1 text-xs sm:text-sm font-semibold">
        <p className="flex items-center gap-2">
          <TruckIcon className="w-4 h-4 shrink-0" />
          <span>
            <strong className="font-extrabold">Free delivery</strong> above {formatRupees(minDeliveryAmount)} within {deliveryRadiusKm} km
          </span>
        </p>
        <p className="flex items-center gap-2">
          <GiftIcon className="w-4 h-4 shrink-0" />
          <span>
            <strong className="font-extrabold">Bulk offer:</strong> {bulkRewardGift} on bills above {formatRupees(bulkRewardAmount)}
          </span>
        </p>
      </div>
    </div>
  );
}
