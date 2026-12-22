import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowRight,
  Globe,
  Layers,
  Puzzle,
  Camera,
  CheckCircle2,
  MessageSquareWarning,
  BookOpen,
  CreditCard,
  Clock,
  Sparkles,
  Users,
  ShieldCheck,
  Smartphone,
  ChevronDown,
  MessageCircle,
  Mail,
  MapPin,
  Plus,
  Minus,
  Calculator,
} from 'lucide-react';
import { WaveDivider, CulturalBadge } from '../components/Ornamentals';
import {
  PACKAGES,
  CUSTOM_MODULE_PRICE,
  PackageId,
  PricingType,
  calculateLocalEstimate,
  formatINR,
} from '../lib/pricing';
import { HeroScene } from '../components/HeroScene';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../lib/whatsapp';

const PROBLEMS = [
  {
    icon: MessageSquareWarning,
    title: 'Bookings scattered on WhatsApp',
    text: 'Customer requests buried under chats, voice notes, and missed replies.',
  },
  {
    icon: BookOpen,
    title: 'Records stuck in notebooks',
    text: 'Important customer details, orders, and dates living in paper registers.',
  },
  {
    icon: CreditCard,
    title: 'Manual payment tracking',
    text: 'Chasing screenshots and updating Excel sheets by hand every evening.',
  },
  {
    icon: Clock,
    title: 'Repetitive admin work',
    text: 'Answering the same questions and sending the same details over and over.',
  },
];

const SERVICES = [
  {
    id: 'websites',
    num: '01',
    icon: Globe,
    title: 'Websites',
    price: 'From ₹9,999 (Founding)',
    desc: 'Mobile-first business websites with 5–15 pages, enquiry forms, WhatsApp integration, and basic SEO.',
    who: 'Local businesses, clinics, studios, shops, and service providers who want a credible home online.',
    features: [
      'Up to 5–15 responsive pages',
      'Enquiry form & WhatsApp button integration',
      'Basic SEO setup for search visibility',
      'Clear business info & service pages',
    ],
    bg: 'bg-[#F5F0D6]',
    accent: 'text-[#D95816]',
  },
  {
    id: 'web-apps',
    num: '02',
    icon: Layers,
    title: 'Web Applications',
    price: 'From ₹29,999 (Regular Standard)',
    desc: 'Booking systems, class management, product catalogues, payments, user logins, and admin dashboards.',
    who: 'Businesses outgrowing WhatsApp threads, Excel spreadsheets, and manual booking registers.',
    features: [
      'Booking & appointment systems',
      'Product catalogues & order flows',
      'User login & payment support',
      'Admin panel for daily operations',
    ],
    bg: 'bg-[#FCBF49]',
    accent: 'text-[#003049]',
  },
  {
    id: 'custom-modules',
    num: '03',
    icon: Puzzle,
    title: 'Custom Modules',
    price: 'From ₹12,999 / module',
    desc: 'Client portals, inventory management, reporting dashboards, third-party integrations, and custom tools.',
    who: 'Teams that want to automate one more specific workflow alongside their site or app.',
    features: [
      'Client portals & status trackers',
      'Inventory / stock list management',
      'Reporting dashboards',
      'Third-party software integrations',
    ],
    bg: 'bg-[#F5F0D6]',
    accent: 'text-[#D62828]',
  },
  {
    id: 'content',
    num: '04',
    icon: Camera,
    title: 'Content & Social Media',
    price: 'Quoted by scope',
    desc: 'Reels, social posts, product & shop photography, content calendars, and monthly reporting.',
    who: 'Businesses that need real photos, reels, and planned posts without a full-time media team.',
    features: [
      'Reels & social media posts',
      'Product & shop photography',
      'Monthly content calendars',
      'Performance reporting',
    ],
    bg: 'bg-[#003049] text-[#EAE2B7]',
    accent: 'text-[#FCBF49]',
    dark: true,
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Tell us what you need',
    desc: 'Two lines about your business and what you want to handle online. We reply directly on WhatsApp or email.',
  },
  {
    step: '02',
    title: 'Clear scope & fixed price',
    desc: 'Before we write a line of code, you get a written scope, fixed price, and realistic timeline.',
  },
  {
    step: '03',
    title: 'Design & build',
    desc: 'Our team builds your site or system in the open, keeping you updated directly with no middlemen.',
  },
  {
    step: '04',
    title: 'Launch & ongoing support',
    desc: 'We hand over full ownership. Bugs in delivered features are fixed free for the life of the site.',
  },
];

const FAQS = [
  {
    q: 'Why is the Founding Client offer cheaper?',
    a: 'We are offering reduced pricing to our first ten clients as we build real business relationships, case studies, and referrals. The exact same scope, delivery, and support apply.',
  },
  {
    q: 'How do payments work?',
    a: 'Projects are split 50% upfront and 50% at go-live. Custom projects above ₹50,000 can be split into three payments. Domain, hosting, and SSL are billed at actual cost.',
  },
  {
    q: 'How long does it take to build?',
    a: 'Starter websites take 2–3 weeks from receipt of the required content. Standard packages take 4–5 weeks, and Premium web apps take 6–8 weeks.',
  },
  {
    q: 'Do I own my website and code after launch?',
    a: 'Yes. Upon completion, we hand over full ownership of your domain, accounts, and delivered code without locking you into proprietary systems.',
  },
  {
    q: 'What happens if something breaks after go-live?',
    a: 'Bugs in delivered features are fixed free for the life of the site. Optional annual support plans are also available (₹2,999 Starter / ₹5,999 Standard / ₹11,999 Premium).',
  },
];

export const Home: React.FC = () => {
  // Interactive Hero Parallax
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  // Interactive Services Detail Selector
  const [activeServiceId, setActiveServiceId] = useState<string>('websites');
  const activeService = SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];

  // Interactive Pricing Calculator
  const [selectedPkg, setSelectedPkg] = useState<PackageId>('standard');
  const [pricingType, setPricingType] = useState<PricingType>('founding');
  const [customModulesCount, setCustomModulesCount] = useState<number>(0);

  const estimate = useMemo(
    () => calculateLocalEstimate(selectedPkg, pricingType, customModulesCount),
    [selectedPkg, pricingType, customModulesCount]
  );

  // Interactive FAQ
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Interactive Contact Form
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [requirements, setRequirements] = useState('');

  // Scroll Reveal Observer
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setParallax({ x, y });
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      "Hi Orin Studio! I'd like to start a project.",
      name ? `Name: ${name}` : '',
      business ? `Business: ${business}` : '',
      `Selected Estimate: ${estimate.package?.name} (${pricingType})${
        customModulesCount > 0 ? ` + ${customModulesCount} custom module(s)` : ''
      } — ${formatINR(estimate.estimatedTotal)}`,
      requirements ? `Requirements: ${requirements}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      {/* HERO SECTION — Website Moodboard V1 Artwork */}
      <section
        id="home"
        onMouseMove={handleHeroMouseMove}
        className="relative overflow-hidden bg-[#F1EBD1] min-h-[560px] md:min-h-[650px] pt-20 flex items-center"
      >
        <img
          src="/images/hero-art.jpg"
          alt="Orin Studio Website Moodboard V1 illustration with glowing sun, swirling clouds, deep blue mountains, pagoda, bonsai pine, and layered waves"
          style={{
            transform: `translate(${parallax.x * -0.5}px, ${parallax.y * -0.4}px) scale(1.03)`,
          }}
          className="absolute inset-0 w-full h-full object-cover object-right-bottom transition-transform duration-300 ease-out pointer-events-none select-none"
        />
        <HeroScene
          style={{
            transform: `translate(${parallax.x * -0.5}px, ${parallax.y * -0.4}px) scale(1.03)`,
          }}
          className="absolute inset-0 w-full h-full transition-transform duration-300 ease-out pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#F1EBD1]/95 via-[#F1EBD1]/60 to-transparent md:from-[#F1EBD1]/85 md:via-[#F1EBD1]/25 md:to-transparent pointer-events-none"
        />

        {/* Soft cream gradient on the left so headline is always crisp on mobile & desktop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#F1EBD1]/95 via-[#F1EBD1]/70 to-transparent md:from-[#F1EBD1]/90 md:via-[#F1EBD1]/35 md:to-transparent pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
          <div className="max-w-xl space-y-6">
            <CulturalBadge label="Ernakulam, Kerala • Digital Studio" />

            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.03] tracking-tight text-[#003049]">
              Let&apos;s build <br />
              <span className="text-[#D95816]">what&apos;s next.</span>
            </h1>

            <p className="text-lg sm:text-xl text-[#003049]/90 max-w-lg leading-relaxed">
              We build websites, web apps and automation systems that help businesses move beyond
              WhatsApp, spreadsheets and manual work.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D95816] text-white font-semibold text-base border-2 border-[#003049] shadow-[4px_4px_0_#003049] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#003049] transition-all"
              >
                Start a Project
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F5F0D6]/95 text-[#003049] font-semibold text-base border-2 border-[#003049] hover:bg-[#FCBF49] transition-colors"
              >
                Explore Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM WE SOLVE */}
      <section className="bg-[#003049] text-[#EAE2B7] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal max-w-2xl mb-12 space-y-3">
            <span className="text-[#FCBF49] text-sm font-semibold uppercase tracking-widest">
              The Problem We Solve
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              From scattered manual processes to{' '}
              <span className="text-[#FCBF49]">organised digital systems.</span>
            </h2>
            <p className="text-[#EAE2B7]/85 text-base sm:text-lg">
              Most small businesses don&apos;t need complicated enterprise software. They just need
              practical tools that stop everyday work from slipping through the cracks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROBLEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="reveal p-6 rounded-2xl bg-[#0A4668] border-2 border-[#EAE2B7]/25 hover:border-[#FCBF49] hover:-translate-y-1 transition-all space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#D95816] text-white flex items-center justify-center border-2 border-[#003049]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white">{item.title}</h3>
                  <p className="text-sm text-[#EAE2B7]/80 leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <WaveDivider topColor="#003049" bottomColor="#EAE2B7" />

      {/* INTERACTIVE SERVICES */}
      <section id="services" className="py-20 bg-[#EAE2B7] grain-surface scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="reveal max-w-xl space-y-2">
            <span className="text-[#D62828] text-sm font-semibold uppercase tracking-widest">
              Our Services
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#003049]">
              Practical digital work, built to last.
            </h2>
            <p className="text-sm text-[#003049]/75">Click any service card to explore details.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              const isActive = svc.id === activeServiceId;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setActiveServiceId(svc.id)}
                  className={`text-left card-editorial rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all ${
                    svc.bg
                  } ${isActive ? 'ring-4 ring-[#D95816]/40 -translate-y-1' : 'opacity-95'}`}
                >
                  <div className="flex items-start justify-between gap-3 w-full">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border-2 border-[#003049] ${
                        svc.dark ? 'bg-[#D95816] text-white' : 'bg-[#003049] text-[#FCBF49]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`font-display font-bold text-xl ${svc.accent}`}>
                      {svc.num}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h3
                      className={`font-display font-bold text-xl ${
                        svc.dark ? 'text-white' : 'text-[#003049]'
                      }`}
                    >
                      {svc.title}
                    </h3>
                    <p
                      className={`text-xs font-semibold uppercase tracking-wider opacity-80 ${
                        svc.dark ? 'text-[#FCBF49]' : 'text-[#D95816]'
                      }`}
                    >
                      {svc.price}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Service Detail Drawer */}
          <div className="reveal card-editorial rounded-3xl bg-[#F5F0D6] p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#003049] text-[#FCBF49]">
                {activeService.num} • {activeService.title}
              </div>
              <h3 className="font-display text-3xl font-bold text-[#003049]">
                {activeService.title}
              </h3>
              <p className="text-base text-[#003049]/85 leading-relaxed">{activeService.desc}</p>
              <p className="text-sm text-[#003049]/75">
                <strong>Best for:</strong> {activeService.who}
              </p>
            </div>
            <div className="lg:col-span-5 bg-[#EAE2B7] border-2 border-[#003049] rounded-2xl p-6 space-y-4">
              <h4 className="font-display font-bold text-lg text-[#003049]">What&apos;s Included</h4>
              <ul className="space-y-2 text-sm">
                {activeService.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#D95816] shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href={buildWhatsAppUrl(
                  `Hi Orin Studio! I'd like to enquire about ${activeService.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D95816] text-white font-semibold text-sm border-2 border-[#003049] hover:bg-[#B5440E] transition-colors"
              >
                Enquire about {activeService.title}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="py-20 bg-[#F5F0D6] border-y-2 border-[#003049]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="text-[#D95816] text-sm font-semibold uppercase tracking-widest">
              How We Work
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#003049]">
              Four simple steps from idea to live.
            </h2>
            <p className="text-[#003049]/80">
              You understand the exact scope and price before development begins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((s) => (
              <div
                key={s.step}
                className="reveal relative p-6 rounded-2xl bg-[#EAE2B7] border-2 border-[#003049] hover:bg-[#FCBF49]/40 transition-colors space-y-3"
              >
                <span className="font-display text-4xl font-bold text-[#D95816] block">
                  {s.step}
                </span>
                <h3 className="font-display font-bold text-xl text-[#003049]">{s.title}</h3>
                <p className="text-sm text-[#003049]/80 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PACKAGES & PRICING CALCULATOR */}
      <section id="packages" className="py-20 bg-[#EAE2B7] grain-surface scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <CulturalBadge label="Interactive Calculator • First 10 Clients" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#003049]">
                Packages &amp; Pricing Calculator
              </h2>
              <p className="text-[#003049]/85">
                Pick a package, toggle Founding vs Regular pricing, and add optional custom modules
                to see your live estimate.
              </p>
            </div>

            {/* Tier Toggle */}
            <div className="inline-flex p-1 rounded-full bg-[#F5F0D6] border-2 border-[#003049] self-start md:self-auto">
              <button
                type="button"
                onClick={() => setPricingType('founding')}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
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
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                  pricingType === 'regular'
                    ? 'bg-[#003049] text-[#EAE2B7]'
                    : 'text-[#003049] hover:bg-[#FCBF49]/40'
                }`}
              >
                Regular
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Package Cards */}
            <div className="lg:col-span-8 space-y-6">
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
                          ? 'bg-[#003049] text-[#EAE2B7] border-[#003049] shadow-[5px_5px_0_#D95816] -translate-y-1'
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
                          {pricingType === 'founding' && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FCBF49] text-[#003049]">
                              Save {formatINR(savings)}
                            </span>
                          )}
                        </div>
                        <div
                          className={`font-display text-3xl font-bold ${
                            isSelected ? 'text-[#FCBF49]' : 'text-[#D95816]'
                          }`}
                        >
                          {formatINR(price)}
                        </div>
                        <p className="text-xs opacity-85">{pkg.tagline}</p>
                        <ul className="space-y-1.5 text-xs pt-1">
                          {pkg.features.slice(0, 4).map((f) => (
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
                      <div className="pt-2 border-t border-current/20 text-[11px] opacity-80">
                        Delivery: {pkg.delivery}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Custom Modules Stepper */}
              <div className="p-5 rounded-2xl bg-[#F5F0D6] border-2 border-[#003049] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#003049]">
                    Optional Custom Modules
                  </h3>
                  <p className="text-xs text-[#003049]/80">
                    Add client portals, inventory lists, or integrations at{' '}
                    <strong>{formatINR(CUSTOM_MODULE_PRICE)}</strong> each.
                  </p>
                </div>
                <div className="inline-flex items-center gap-3 self-start sm:self-auto">
                  <button
                    type="button"
                    aria-label="Remove module"
                    disabled={customModulesCount === 0}
                    onClick={() => setCustomModulesCount((c) => Math.max(0, c - 1))}
                    className="w-10 h-10 rounded-full border-2 border-[#003049] bg-[#EAE2B7] flex items-center justify-center hover:bg-[#FCBF49] disabled:opacity-40"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-display font-bold text-2xl w-8 text-center">
                    {customModulesCount}
                  </span>
                  <button
                    type="button"
                    aria-label="Add module"
                    onClick={() => setCustomModulesCount((c) => Math.min(20, c + 1))}
                    className="w-10 h-10 rounded-full border-2 border-[#003049] bg-[#D95816] text-white flex items-center justify-center hover:bg-[#B5440E]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Live Estimate Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="card-editorial rounded-3xl bg-[#003049] text-[#EAE2B7] p-7 space-y-5">
                <div className="flex items-center gap-2 text-[#FCBF49]">
                  <Calculator className="w-5 h-5" />
                  <h3 className="font-display font-bold text-xl">Live Estimate</h3>
                </div>
                <div className="space-y-2.5 text-sm border-y border-[#EAE2B7]/20 py-4">
                  <div className="flex justify-between">
                    <span>
                      {estimate.package?.name} ({pricingType})
                    </span>
                    <span className="font-semibold text-white">
                      {formatINR(estimate.packagePrice)}
                    </span>
                  </div>
                  {customModulesCount > 0 && (
                    <div className="flex justify-between">
                      <span>Custom Modules (×{customModulesCount})</span>
                      <span className="font-semibold text-white">
                        {formatINR(estimate.modulesCost)}
                      </span>
                    </div>
                  )}
                  {estimate.savings > 0 && (
                    <div className="flex justify-between text-[#FCBF49]">
                      <span>Founding Savings</span>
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
                <a
                  href={buildWhatsAppUrl(
                    `Hi Orin Studio! My estimate: ${estimate.package?.name} (${pricingType})${
                      customModulesCount > 0 ? ` + ${customModulesCount} custom module(s)` : ''
                    } = ${formatINR(estimate.estimatedTotal)}. Let's discuss!`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#D95816] text-white font-semibold border-2 border-[#FCBF49] hover:bg-[#B5440E] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Estimate on WhatsApp
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ABOUT / WHY ORIN STUDIO */}
      <section id="about" className="py-16 bg-[#FCBF49] border-y-2 border-[#003049] scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="reveal max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#003049]">
              Why work with Orin Studio
            </h2>
            <p className="text-[#003049]/85">
              We are an eight-person studio in Perumbavoor, Ernakulam, Kerala focused on practical,
              reliable digital systems—not corporate fluff.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="reveal flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#003049] text-[#FCBF49] flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-[#003049]">
                  8-person hands-on team
                </h3>
                <p className="text-sm text-[#003049]/85 mt-1">
                  You talk directly to the people designing and building your project.
                </p>
              </div>
            </div>
            <div className="reveal flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#003049] text-[#FCBF49] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-[#003049]">
                  Full ownership &amp; lifetime bug fixes
                </h3>
                <p className="text-sm text-[#003049]/85 mt-1">
                  You own your domain, accounts, and code. Bugs in delivered features are fixed free.
                </p>
              </div>
            </div>
            <div className="reveal flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#003049] text-[#FCBF49] flex items-center justify-center shrink-0">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-[#003049]">
                  Mobile-first &amp; practical
                </h3>
                <p className="text-sm text-[#003049]/85 mt-1">
                  Designed for how real customers in Kerala actually browse, book, and message.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-[#EAE2B7] grain-surface scroll-mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="reveal space-y-2">
            <span className="text-[#D95816] text-sm font-semibold uppercase tracking-widest">
              FAQ
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#003049]">
              Straight answers, no fine print.
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="reveal rounded-2xl bg-[#F5F0D6] border-2 border-[#003049] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-display font-bold text-base sm:text-lg text-[#003049] hover:bg-[#FCBF49]/30 transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#D95816] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm sm:text-base text-[#003049]/85 leading-relaxed border-t border-[#003049]/15 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT / FINAL CTA */}
      <section id="contact" className="relative overflow-hidden py-20 bg-[#D95816] text-white scroll-mt-16">
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="reveal lg:col-span-6 space-y-6">
              <Sparkles className="w-8 h-8 text-[#FCBF49]" />
              <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
                Tell us what your business needs to do online.
              </h2>
              <p className="text-lg text-white/90">
                Two lines are enough to get started. Message us on WhatsApp or email and we&apos;ll
                help you figure out the right solution and cost.
              </p>
              <div className="space-y-3 text-sm pt-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white hover:text-[#FCBF49] transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-[#FCBF49]" />
                  <span>{BUSINESS_INFO.phoneDisplay} (WhatsApp)</span>
                </a>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-center gap-3 text-white hover:text-[#FCBF49] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#FCBF49]" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
                <div className="flex items-start gap-3 text-white/90">
                  <MapPin className="w-5 h-5 text-[#FCBF49] shrink-0 mt-0.5" />
                  <span>{BUSINESS_INFO.addressLines.join(', ')}</span>
                </div>
              </div>
            </div>

            <div className="reveal lg:col-span-6">
              <form
                onSubmit={handleWhatsAppSubmit}
                className="rounded-3xl bg-[#F5F0D6] text-[#003049] border-2 border-[#003049] shadow-[6px_6px_0_#003049] p-6 sm:p-8 space-y-4"
              >
                <h3 className="font-display font-bold text-2xl">Start via WhatsApp</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name *"
                    className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#003049] text-sm outline-none focus:border-[#D95816]"
                  />
                  <input
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="Business name"
                    className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#003049] text-sm outline-none focus:border-[#D95816]"
                  />
                </div>
                <textarea
                  rows={4}
                  required
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Briefly tell us what you need *"
                  className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#003049] text-sm outline-none focus:border-[#D95816] resize-y"
                />
                <div className="text-xs text-[#003049]/75">
                  Includes your selected estimate: <strong>{estimate.package?.name}</strong> (
                  {formatINR(estimate.estimatedTotal)})
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#003049] text-[#EAE2B7] font-semibold border-2 border-[#003049] hover:bg-[#0A4668] transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-[#FCBF49]" />
                  Send on WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
