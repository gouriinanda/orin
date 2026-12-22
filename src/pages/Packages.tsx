import React, { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Plus, Minus, ArrowRight, Calculator, ShieldCheck, Info } from 'lucide-react';
import {
  PACKAGES,
  CUSTOM_MODULE_PRICE,
  CUSTOM_MODULE_IDEAS,
  PackageId,
  PricingType,
  calculateLocalEstimate,
  formatINR,
} from '../lib/pricing';
import { CulturalBadge } from '../components/Ornamentals';

export const Packages: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialPkg = (searchParams.get('pkg') as PackageId) || 'standard';
  const validInitialPkg: PackageId = ['starter', 'standard', 'premium'].includes(initialPkg)
    ? initialPkg
    : 'standard';

  const [selectedPkg, setSelectedPkg] = useState<PackageId>(validInitialPkg);
  const [pricingType, setPricingType] = useState<PricingType>('founding');
  const [customModulesCount, setCustomModulesCount] = useState<number>(0);

  const estimate = useMemo(
    () => calculateLocalEstimate(selectedPkg, pricingType, customModulesCount),
    [selectedPkg, pricingType, customModulesCount]
  );

  const handleContinueToEnquiry = () => {
    const qs = new URLSearchParams({
      pkg: selectedPkg,
      pricing: pricingType,
      modules: String(customModulesCount),
    });
    navigate(`/contact?${qs.toString()}`);
  };

  return (
    <div className="bg-[#EAE2B7] grain-surface py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <CulturalBadge label="Transparent Pricing" />
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#003049] leading-tight">
            Packages &amp; <span className="text-[#D95816]">Pricing Calculator</span>
          </h1>
          <p className="text-lg text-[#003049]/85 leading-relaxed">
            Fixed-scope packages with clear delivery timelines. Switch between Founding Client
            pricing (first 10 clients) and Regular pricing, and add optional custom modules.
          </p>
        </div>

        {/* Interactive Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Selector Controls */}
          <div className="lg:col-span-8 space-y-8">
            {/* Pricing Tier Toggle */}
            <div className="p-6 rounded-2xl bg-[#F5F0D6] border-2 border-[#003049] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display font-bold text-lg text-[#003049]">
                  1. Choose Pricing Tier
                </h2>
                <p className="text-xs text-[#003049]/75">
                  Founding pricing applies to our first 10 clients. Same scope, delivery, and support.
                </p>
              </div>
              <div className="inline-flex p-1 rounded-full bg-[#EAE2B7] border-2 border-[#003049] self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setPricingType('founding')}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                    pricingType === 'founding'
                      ? 'bg-[#D95816] text-white'
                      : 'text-[#003049] hover:bg-[#FCBF49]/40'
                  }`}
                >
                  Founding
                </button>
                <button
                  type="button"
                  onClick={() => setPricingType('regular')}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                    pricingType === 'regular'
                      ? 'bg-[#003049] text-[#EAE2B7]'
                      : 'text-[#003049] hover:bg-[#FCBF49]/40'
                  }`}
                >
                  Regular
                </button>
              </div>
            </div>

            {/* Package Cards */}
            <div className="space-y-4">
              <h2 className="font-display font-bold text-lg text-[#003049]">
                2. Select a Package
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {PACKAGES.map((pkg) => {
                  const isSelected = selectedPkg === pkg.id;
                  const price = pricingType === 'founding' ? pkg.foundingPrice : pkg.regularPrice;
                  const savings = pkg.regularPrice - pkg.foundingPrice;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPkg(pkg.id)}
                      className={`text-left rounded-2xl p-6 border-2 transition-all flex flex-col justify-between gap-4 ${
                        isSelected
                          ? 'bg-[#003049] text-[#EAE2B7] border-[#003049] shadow-[5px_5px_0_#D95816]'
                          : 'bg-[#F5F0D6] text-[#003049] border-[#003049] hover:bg-[#FCBF49]/30'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-display font-bold text-xl ${
                              isSelected ? 'text-white' : 'text-[#003049]'
                            }`}
                          >
                            {pkg.name}
                          </span>
                          {pkg.recommended && (
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#FCBF49] text-[#003049]">
                              Popular
                            </span>
                          )}
                        </div>

                        <div>
                          <div
                            className={`font-display text-3xl font-bold ${
                              isSelected ? 'text-[#FCBF49]' : 'text-[#D95816]'
                            }`}
                          >
                            {formatINR(price)}
                          </div>
                          {pricingType === 'founding' && (
                            <div className="text-xs opacity-75 mt-0.5">
                              Save {formatINR(savings)} off {formatINR(pkg.regularPrice)}
                            </div>
                          )}
                        </div>

                        <p className="text-xs opacity-85">{pkg.tagline}</p>
                        <ul className="space-y-1.5 text-xs pt-1">
                          {pkg.features.map((f) => (
                            <li key={f} className="flex items-start gap-2">
                              <CheckCircle2
                                className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                                  isSelected ? 'text-[#FCBF49]' : 'text-[#D95816]'
                                }`}
                              />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-current/20 text-[11px] opacity-80">
                        Delivery: {pkg.delivery}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Modules */}
            <div className="p-6 rounded-2xl bg-[#F5F0D6] border-2 border-[#003049] space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display font-bold text-lg text-[#003049]">
                    3. Add Optional Custom Modules
                  </h2>
                  <p className="text-sm text-[#003049]/80">
                    Starting at <strong>{formatINR(CUSTOM_MODULE_PRICE)}</strong> per module.
                  </p>
                </div>

                <div className="inline-flex items-center gap-3 self-start sm:self-auto">
                  <button
                    type="button"
                    aria-label="Remove custom module"
                    onClick={() => setCustomModulesCount((c) => Math.max(0, c - 1))}
                    className="w-10 h-10 rounded-full border-2 border-[#003049] bg-[#EAE2B7] flex items-center justify-center hover:bg-[#FCBF49] disabled:opacity-40"
                    disabled={customModulesCount === 0}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-display font-bold text-2xl w-8 text-center">
                    {customModulesCount}
                  </span>
                  <button
                    type="button"
                    aria-label="Add custom module"
                    onClick={() => setCustomModulesCount((c) => Math.min(20, c + 1))}
                    className="w-10 h-10 rounded-full border-2 border-[#003049] bg-[#D95816] text-white flex items-center justify-center hover:bg-[#B5440E]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {CUSTOM_MODULE_IDEAS.map((idea) => (
                  <span
                    key={idea}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-[#EAE2B7] border border-[#003049]/40 text-[#003049]"
                  >
                    {idea}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live Summary Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="card-editorial rounded-3xl bg-[#003049] text-[#EAE2B7] p-7 space-y-6">
              <div className="flex items-center gap-2.5 text-[#FCBF49]">
                <Calculator className="w-5 h-5" />
                <h2 className="font-display font-bold text-xl">Your Estimate</h2>
              </div>

              <div className="space-y-3 text-sm border-y border-[#EAE2B7]/20 py-4">
                <div className="flex justify-between">
                  <span>
                    {estimate.package?.name} Package ({pricingType})
                  </span>
                  <span className="font-semibold text-white">
                    {formatINR(estimate.packagePrice)}
                  </span>
                </div>
                {customModulesCount > 0 && (
                  <div className="flex justify-between">
                    <span>
                      Custom Modules ({customModulesCount} × {formatINR(CUSTOM_MODULE_PRICE)})
                    </span>
                    <span className="font-semibold text-white">
                      {formatINR(estimate.modulesCost)}
                    </span>
                  </div>
                )}
                {estimate.savings > 0 && (
                  <div className="flex justify-between text-[#FCBF49]">
                    <span>Founding Client Savings</span>
                    <span className="font-semibold">−{formatINR(estimate.savings)}</span>
                  </div>
                )}
              </div>

              <div>
                <div className="text-xs uppercase tracking-wider text-[#EAE2B7]/75">
                  Estimated Total
                </div>
                <div className="font-display text-4xl font-bold text-white mt-1">
                  {formatINR(estimate.estimatedTotal)}
                </div>
                <div className="text-xs text-[#FCBF49] mt-1">{estimate.paymentSplit}</div>
              </div>

              <button
                type="button"
                onClick={handleContinueToEnquiry}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#D95816] text-white font-semibold border-2 border-[#FCBF49] hover:bg-[#B5440E] transition-colors"
              >
                Continue to Enquiry
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-[#EAE2B7]/70 flex items-start gap-2 leading-relaxed">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#FCBF49]" />
                <span>
                  This is an estimate. Final pricing is verified server-side upon enquiry and
                  confirmed in your written scope before work starts.
                </span>
              </p>
            </div>
          </aside>
        </div>

        {/* Terms & Optional Annual Support */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          <div className="p-8 rounded-2xl bg-[#F5F0D6] border-2 border-[#003049] space-y-4">
            <h3 className="font-display font-bold text-2xl text-[#003049] flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-[#D95816]" />
              Payment Terms &amp; After Go-Live
            </h3>
            <ul className="space-y-2.5 text-sm text-[#003049]/90 leading-relaxed list-disc pl-5">
              <li>50% upfront, 50% at go-live.</li>
              <li>Custom projects above ₹50,000 can be split into three payments.</li>
              <li>Domain and hosting are billed at actual cost.</li>
              <li>SSL and other provider charges are billed at actual cost where applicable.</li>
              <li>
                <strong>After go-live:</strong> Bugs in delivered features are fixed free for the
                life of the site. New features are quoted separately.
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-2xl bg-[#F5F0D6] border-2 border-[#003049] space-y-4">
            <h3 className="font-display font-bold text-2xl text-[#003049]">
              Optional Annual Support
            </h3>
            <p className="text-sm text-[#003049]/80">
              For businesses that want ongoing assistance beyond free bug fixes.
            </p>
            <div className="divide-y divide-[#003049]/20 border-y border-[#003049]/20">
              {PACKAGES.map((pkg) => (
                <div key={pkg.id} className="py-3 flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#003049]">{pkg.name} Package</span>
                  <span className="font-display font-bold text-[#D95816] text-lg">
                    {formatINR(pkg.annualSupport)} / year
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
