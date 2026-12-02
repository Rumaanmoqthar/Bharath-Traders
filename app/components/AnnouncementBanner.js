import { formatRupees } from "@/lib/format";
import { TruckIcon, GiftIcon } from "./Icons";
import { TermsButton } from "./TermsProvider";

export default function AnnouncementBanner({
  sameDayCutoff = "12 noon",
  bulkRewardAmount = 50000,
  bulkRewardGift = "Free branded T-shirt & cap",
}) {
  return (
    <div className="bg-gradient-to-r from-champagne-300 via-champagne-200 to-champagne-300 text-mocha-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-center gap-x-8 gap-y-1 text-xs sm:text-sm">
        <p className="flex items-center gap-2">
          <TruckIcon className="w-4 h-4 shrink-0 text-ember-600" />
          <span>
            <strong className="font-semibold">Free delivery</strong> on qualifying cement &amp; steel orders · Same-day on most orders before {sameDayCutoff}{" "}
            <TermsButton className="font-semibold text-ember-700 underline underline-offset-2 hover:text-ember-600">
              See terms
            </TermsButton>
          </span>
        </p>
        <p className="flex items-center gap-2">
          <GiftIcon className="w-4 h-4 shrink-0 text-ember-600" />
          <span>
            <strong className="font-semibold">Bulk offer:</strong> {bulkRewardGift} on bills above {formatRupees(bulkRewardAmount)}
          </span>
        </p>
      </div>
    </div>
  );
}
