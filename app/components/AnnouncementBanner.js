import React from 'react';

export default function AnnouncementBanner({
  minDeliveryAmount = 5000,
  deliveryRadiusKm = 10,
  bulkRewardAmount = 50000,
}) {
  return (
    <div className="bg-amber-100 border-b border-amber-200 py-2.5 px-4 text-amber-900">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-xs sm:text-sm font-semibold text-center">
        
        {/* Free Delivery Perk */}
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-amber-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 102 0m-8 0a1 1 0 102 0" />
          </svg>
          <span>
            FREE Delivery on orders above <span className="underline decoration-amber-500">₹{minDeliveryAmount.toLocaleString('en-IN')}</span> within {deliveryRadiusKm} km radius
          </span>
        </div>

        {/* Divider for Desktop */}
        <span className="hidden sm:inline text-amber-300">|</span>

        {/* Bulk Buyer Perk */}
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-amber-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 13C10.832 21 2 15 2 11V6l10-4 10 4v5c0 4-8.832 10-10 13z" />
          </svg>
          <span>
            Bulk Special: Free Branded T-Shirt &amp; Cap on bills above ₹{bulkRewardAmount.toLocaleString('en-IN')}
          </span>
        </div>

      </div>
    </div>
  );
}
