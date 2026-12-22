export const PRICING_PACKAGES = {
  starter: {
    id: 'starter',
    name: 'Starter',
    foundingPrice: 9999,
    regularPrice: 14999,
    annualSupport: 2999,
    delivery: '2–3 weeks from receipt of required content',
    pages: 'Up to 5 pages',
    tagline: 'A clean, mobile-first site that gets found and generates enquiries.',
  },
  standard: {
    id: 'standard',
    name: 'Standard',
    foundingPrice: 19999,
    regularPrice: 29999,
    annualSupport: 5999,
    delivery: '4–5 weeks',
    pages: 'Up to 10 pages',
    tagline: 'A site that handles bookings, orders, catalogues, or payments.',
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    foundingPrice: 49999,
    regularPrice: 59999,
    annualSupport: 11999,
    delivery: '6–8 weeks',
    pages: 'Up to 15 pages',
    tagline: 'A custom web app built to run day-to-day business operations.',
  },
};

export const CUSTOM_MODULE_PRICE = 12999;

export const ENQUIRY_STATUSES = [
  'New',
  'Contacted',
  'Discussion',
  'Proposal sent',
  'Converted',
  'Closed',
];

/**
 * Authoritative server-side pricing calculation.
 * Never trusts totals calculated on the frontend.
 */
export function calculateEstimate({
  selectedPackage,
  pricingType = 'founding',
  customModulesCount = 0,
}) {
  const pkgKey = typeof selectedPackage === 'string' ? selectedPackage.toLowerCase() : '';
  const pkg = PRICING_PACKAGES[pkgKey] || null;

  const normalizedType = pricingType === 'regular' ? 'regular' : 'founding';
  const moduleQty = Number.isInteger(customModulesCount)
    ? Math.max(0, Math.min(20, customModulesCount))
    : 0;

  if (!pkg) {
    const modulesCost = moduleQty * CUSTOM_MODULE_PRICE;
    return {
      packageId: null,
      packageName: null,
      pricingType: normalizedType,
      packagePrice: 0,
      regularPackagePrice: 0,
      savings: 0,
      customModulesCount: moduleQty,
      modulesCost,
      estimatedTotal: modulesCost,
      annualSupportOptional: 0,
      paymentSplit: modulesCost > 50000 ? '3-part milestone split available' : '50% upfront, 50% at go-live',
    };
  }

  const packagePrice = normalizedType === 'founding' ? pkg.foundingPrice : pkg.regularPrice;
  const savings = normalizedType === 'founding' ? pkg.regularPrice - pkg.foundingPrice : 0;
  const modulesCost = moduleQty * CUSTOM_MODULE_PRICE;
  const estimatedTotal = packagePrice + modulesCost;

  return {
    packageId: pkg.id,
    packageName: pkg.name,
    pricingType: normalizedType,
    packagePrice,
    regularPackagePrice: pkg.regularPrice,
    savings,
    customModulesCount: moduleQty,
    modulesCost,
    estimatedTotal,
    annualSupportOptional: pkg.annualSupport,
    paymentSplit: estimatedTotal > 50000 ? '3-part milestone split available' : '50% upfront, 50% at go-live',
  };
}
