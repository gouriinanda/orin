import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Send,
  MessageCircle,
  Mail,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Calculator,
} from 'lucide-react';
import { CulturalBadge } from '../components/Ornamentals';
import {
  PACKAGES,
  PackageId,
  PricingType,
  calculateLocalEstimate,
  formatINR,
} from '../lib/pricing';
import { submitEnquiry } from '../lib/api';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../lib/whatsapp';

const SERVICE_OPTIONS = [
  'Websites',
  'Web Applications',
  'Custom Modules',
  'Content & Social Media',
  'Not sure yet — help me decide',
];

export const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();

  const initialPkg = (searchParams.get('pkg') || '') as PackageId | '';
  const validInitialPkg: PackageId | '' = ['starter', 'standard', 'premium'].includes(initialPkg)
    ? initialPkg
    : '';
  const initialPricing: PricingType =
    searchParams.get('pricing') === 'regular' ? 'regular' : 'founding';
  const initialModules = Math.max(0, Math.min(20, Number(searchParams.get('modules') || 0)));
  const initialService = searchParams.get('service') || SERVICE_OPTIONS[0];

  const [customerName, setCustomerName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [interestedService, setInterestedService] = useState(
    SERVICE_OPTIONS.includes(initialService) ? initialService : SERVICE_OPTIONS[0]
  );
  const [selectedPackage, setSelectedPackage] = useState<PackageId | ''>(validInitialPkg);
  const [pricingType, setPricingType] = useState<PricingType>(initialPricing);
  const [customModulesCount, setCustomModulesCount] = useState<number>(initialModules);
  const [customModulesNotes, setCustomModulesNotes] = useState('');
  const [requirements, setRequirements] = useState('');
  const [website, setWebsite] = useState(''); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successData, setSuccessData] = useState<{
    referenceId: string;
    estimatedPrice: number;
    savings: number;
  } | null>(null);

  const estimate = useMemo(
    () => calculateLocalEstimate(selectedPackage, pricingType, customModulesCount),
    [selectedPackage, pricingType, customModulesCount]
  );

  const whatsappMessage = useMemo(() => {
    const parts = [
      "Hi Orin Studio! I'd like to start a project.",
      customerName ? `Name: ${customerName}` : '',
      businessName ? `Business: ${businessName}` : '',
      `Service: ${interestedService}`,
      selectedPackage
        ? `Package: ${selectedPackage} (${pricingType}) — Est. ${formatINR(estimate.estimatedTotal)}`
        : '',
      customModulesCount > 0 ? `Custom modules: ${customModulesCount}` : '',
      requirements ? `Details: ${requirements}` : '',
    ].filter(Boolean);
    return parts.join('\n');
  }, [
    customerName,
    businessName,
    interestedService,
    selectedPackage,
    pricingType,
    customModulesCount,
    estimate.estimatedTotal,
    requirements,
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');
    setSubmitting(true);

    try {
      const res = await submitEnquiry({
        customerName,
        businessName,
        whatsappNumber,
        email,
        interestedService,
        selectedPackage,
        pricingType,
        customModulesCount,
        customModulesNotes,
        requirements,
        website,
      });
      setSuccessData({
        referenceId: res.enquiry.referenceId,
        estimatedPrice: res.enquiry.estimatedPrice,
        savings: res.enquiry.savings,
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not submit your enquiry. Please check your details and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#EAE2B7] grain-surface py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <CulturalBadge label="Start a Project" />
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#003049] leading-tight">
            Tell us what your business needs <span className="text-[#D95816]">to do online.</span>
          </h1>
          <p className="text-lg text-[#003049]/85">
            Two lines are enough to get started. We&apos;ll review your request and reply with the
            right approach and a clear cost estimate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form Column */}
          <div className="lg:col-span-8">
            {successData ? (
              <div className="card-editorial rounded-3xl bg-[#F5F0D6] p-8 md:p-12 space-y-6 text-center">
                <div className="w-16 h-16 rounded-full bg-[#003049] text-[#FCBF49] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-display text-3xl font-bold text-[#003049]">
                    Enquiry Received!
                  </h2>
                  <p className="text-sm text-[#003049]/80">
                    Reference ID:{' '}
                    <strong className="font-mono text-[#D95816]">{successData.referenceId}</strong>
                  </p>
                </div>

                {successData.estimatedPrice > 0 && (
                  <div className="max-w-sm mx-auto p-4 rounded-xl bg-[#EAE2B7] border-2 border-[#003049] text-sm space-y-1">
                    <div className="text-[#003049]/75">Server-verified estimate</div>
                    <div className="font-display text-3xl font-bold text-[#003049]">
                      {formatINR(successData.estimatedPrice)}
                    </div>
                    {successData.savings > 0 && (
                      <div className="text-xs font-semibold text-[#D95816]">
                        Includes {formatINR(successData.savings)} Founding Client savings
                      </div>
                    )}
                  </div>
                )}

                <p className="text-sm text-[#003049]/85 max-w-md mx-auto">
                  Our team will review your requirements and reach out on WhatsApp or email. Want to
                  message us right away?
                </p>

                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hi Orin Studio! I just submitted enquiry ${successData.referenceId} (${customerName}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D95816] text-white font-semibold border-2 border-[#003049] hover:bg-[#B5440E]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Continue on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSuccessData(null);
                      setRequirements('');
                    }}
                    className="px-6 py-3 rounded-full bg-[#EAE2B7] text-[#003049] font-semibold border-2 border-[#003049] hover:bg-[#FCBF49]"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="card-editorial rounded-3xl bg-[#F5F0D6] p-6 sm:p-10 space-y-6"
              >
                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                {errorMsg && (
                  <div className="p-4 rounded-xl bg-[#D62828]/10 border-2 border-[#D62828] text-[#D62828] text-sm flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-sm font-semibold text-[#003049]">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Rahul Menon"
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#003049] text-sm focus:border-[#D95816] outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="business" className="block text-sm font-semibold text-[#003049]">
                      Business Name
                    </label>
                    <input
                      id="business"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Malabar Bakehouse"
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#003049] text-sm focus:border-[#D95816] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="whatsapp" className="block text-sm font-semibold text-[#003049]">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      id="whatsapp"
                      type="tel"
                      required
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#003049] text-sm focus:border-[#D95816] outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-sm font-semibold text-[#003049]">
                      Email (optional)
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@business.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#003049] text-sm focus:border-[#D95816] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="space-y-1.5 sm:col-span-2">
                    <label htmlFor="service" className="block text-sm font-semibold text-[#003049]">
                      Service Category *
                    </label>
                    <select
                      id="service"
                      value={interestedService}
                      onChange={(e) => setInterestedService(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#003049] text-sm focus:border-[#D95816] outline-none"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="pkg" className="block text-sm font-semibold text-[#003049]">
                      Package (optional)
                    </label>
                    <select
                      id="pkg"
                      value={selectedPackage}
                      onChange={(e) => setSelectedPackage(e.target.value as PackageId | '')}
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#003049] text-sm focus:border-[#D95816] outline-none"
                    >
                      <option value="">None / Not sure</option>
                      {PACKAGES.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="pricingType" className="block text-sm font-semibold text-[#003049]">
                      Pricing Type
                    </label>
                    <select
                      id="pricingType"
                      value={pricingType}
                      onChange={(e) => setPricingType(e.target.value as PricingType)}
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#003049] text-sm focus:border-[#D95816] outline-none"
                    >
                      <option value="founding">Founding Client (first 10 clients)</option>
                      <option value="regular">Regular Pricing</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="modules" className="block text-sm font-semibold text-[#003049]">
                      Custom Modules (₹12,999 each)
                    </label>
                    <input
                      id="modules"
                      type="number"
                      min={0}
                      max={20}
                      value={customModulesCount}
                      onChange={(e) =>
                        setCustomModulesCount(Math.max(0, Math.min(20, Number(e.target.value || 0))))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#003049] text-sm focus:border-[#D95816] outline-none"
                    />
                  </div>
                </div>

                {customModulesCount > 0 && (
                  <div className="space-y-1.5">
                    <label htmlFor="modNotes" className="block text-sm font-semibold text-[#003049]">
                      What custom modules do you need?
                    </label>
                    <input
                      id="modNotes"
                      type="text"
                      value={customModulesNotes}
                      onChange={(e) => setCustomModulesNotes(e.target.value)}
                      placeholder="e.g. Inventory tracking, dealer portal"
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#003049] text-sm focus:border-[#D95816] outline-none"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <label htmlFor="requirements" className="block text-sm font-semibold text-[#003049]">
                    Project Requirements *
                  </label>
                  <textarea
                    id="requirements"
                    required
                    rows={4}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Briefly tell us what your business does and what you'd like to build..."
                    className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#003049] text-sm focus:border-[#D95816] outline-none resize-y"
                  />
                </div>

                {estimate.estimatedTotal > 0 && (
                  <div className="p-4 rounded-xl bg-[#EAE2B7] border-2 border-[#003049] flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#003049]">
                      <Calculator className="w-4 h-4 text-[#D95816]" />
                      Estimated Total ({pricingType})
                    </div>
                    <div className="text-right">
                      <div className="font-display text-xl font-bold text-[#D95816]">
                        {formatINR(estimate.estimatedTotal)}
                      </div>
                      {estimate.savings > 0 && (
                        <div className="text-[11px] font-medium text-[#003049]/75">
                          Saves {formatINR(estimate.savings)}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#D95816] text-white font-semibold text-base border-2 border-[#003049] shadow-[4px_4px_0_#003049] hover:bg-[#B5440E] disabled:opacity-60 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Sending Enquiry...' : 'Submit Project Enquiry'}
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Info Column */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="card-editorial rounded-2xl bg-[#003049] text-[#EAE2B7] p-7 space-y-5">
              <h2 className="font-display font-bold text-2xl text-white">Direct Contact</h2>
              <div className="space-y-4 text-sm">
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#D95816] text-white font-semibold hover:bg-[#B5440E] transition-colors"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <div>
                    <div>WhatsApp Us</div>
                    <div className="text-xs font-normal opacity-90">{BUSINESS_INFO.phoneDisplay}</div>
                  </div>
                </a>

                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-center gap-3 text-[#EAE2B7]/90 hover:text-[#FCBF49] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#FCBF49] shrink-0" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>

                <div className="flex items-start gap-3 text-[#EAE2B7]/90">
                  <MapPin className="w-5 h-5 text-[#FCBF49] shrink-0 mt-0.5" />
                  <span>{BUSINESS_INFO.addressLines.join(', ')}</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#FCBF49] border-2 border-[#003049] space-y-2 text-sm text-[#003049]">
              <h3 className="font-display font-bold text-lg">What happens next?</h3>
              <ol className="list-decimal pl-5 space-y-1.5 text-[#003049]/90">
                <li>We read your enquiry directly—no sales scripts.</li>
                <li>We reply on WhatsApp or email to clarify any details.</li>
                <li>You receive a fixed scope, price, and timeline before work begins.</li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
