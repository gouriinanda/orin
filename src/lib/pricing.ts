export type PackageId = 'starter' | 'standard' | 'premium';
export type PricingType = 'founding' | 'regular';

export interface PackageSpec {
  id: PackageId;
  name: string;
  foundingPrice: number;
  regularPrice: number;
  annualSupport: number;
  delivery: string;
  pages: string;
  tagline: string;
  features: string[];
  recommended?: boolean;
}

export const PACKAGES: PackageSpec[] = [
  {
    id: 'starter',
    name: 'Starter',
    foundingPrice: 9999,
    regularPrice: 14999,
    annualSupport: 2999,
    delivery: '2–3 weeks from receipt of required content',
    pages: 'Up to 5 pages',
    tagline: 'A clean, mobile-first site that gets found and generates enquiries.',
    features: [
      'Up to 5 pages',
      'Mobile and desktop responsive layouts',
      'Enquiry form',
      'WhatsApp integration button',
      'Basic SEO setup',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    foundingPrice: 19999,
    regularPrice: 29999,
    annualSupport: 5999,
    delivery: '4–5 weeks',
    pages: 'Up to 10 pages',
    tagline: 'A site that handles bookings, orders, catalogues, or payments.',
    recommended: true,
    features: [
      'Up to 10 pages',
      'User login',
      'One working module (booking, catalogue, or payments)',
      'Admin panel',
      'Enquiry form & WhatsApp integration',
      'Basic SEO setup',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    foundingPrice: 49999,
    regularPrice: 59999,
    annualSupport: 11999,
    delivery: '6–8 weeks',
    pages: 'Up to 15 pages',
    tagline: 'A custom web app built to run day-to-day business operations.',
    features: [
      'Up to 15 pages',
      'User login with roles',
      'Up to three working modules',
      'Full admin dashboard',
      'WhatsApp & third-party integration support',
      'Basic SEO setup',
    ],
  },
];

export const CUSTOM_MODULE_PRICE = 12999;

export const CUSTOM_MODULE_IDEAS = [
  'Client portal',
  'Inventory / stock list',
  'Reporting dashboard',
  'Booking & schedule module',
  'Third-party integration',
  'Custom business tool',
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function calculateLocalEstimate(
  packageId: PackageId | '',
  pricingType: PricingType,
  customModulesCount: number
) {
  const pkg = PACKAGES.find((p) => p.id === packageId) || null;
  const qty = Math.max(0, Math.min(20, Math.floor(customModulesCount || 0)));
  const packagePrice = pkg ? (pricingType === 'founding' ? pkg.foundingPrice : pkg.regularPrice) : 0;
  const savings = pkg && pricingType === 'founding' ? pkg.regularPrice - pkg.foundingPrice : 0;
  const modulesCost = qty * CUSTOM_MODULE_PRICE;
  const estimatedTotal = packagePrice + modulesCost;

  return {
    package: pkg,
    packagePrice,
    savings,
    modulesCost,
    estimatedTotal,
    annualSupport: pkg ? pkg.annualSupport : 0,
    paymentSplit:
      estimatedTotal > 50000
        ? 'Eligible for 3-part payment split'
        : '50% upfront, 50% at go-live',
  };
}
