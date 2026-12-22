import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Layers, Puzzle, Camera, CheckCircle2 } from 'lucide-react';
import { CulturalBadge } from '../components/Ornamentals';

const SERVICE_DETAILS = [
  {
    id: 'websites',
    num: '01',
    icon: Globe,
    title: 'Websites',
    pricing: 'Starter from ₹9,999 (Founding) / ₹14,999 (Regular)',
    whatItIs:
      'Mobile-first, fast-loading business websites designed to clearly explain what you offer and make it easy for customers to reach you.',
    whoNeedsIt:
      'Local businesses, clinics, studios, shops, contractors, and service providers who currently rely only on Instagram, Google Maps, or word-of-mouth.',
    problemsSolved:
      'Gives your business a credible home online where customers can find timings, services, and send enquiries without back-and-forth messaging.',
    features: [
      '5 to 15 responsive pages (Starter, Standard, or Premium)',
      'Enquiry forms connected to your email or workflow',
      'Direct WhatsApp button integration',
      'Basic SEO setup for search visibility',
      'Business info, service pages, and clear CTAs',
    ],
    examples: 'Illustrative examples: bakery menu site, dental clinic site, homestay showcase.',
    bg: 'bg-[#F5F0D6]',
  },
  {
    id: 'web-apps',
    num: '02',
    icon: Layers,
    title: 'Web Applications',
    pricing: 'From ₹29,999 (Regular Standard) / ₹19,999 (Founding Standard)',
    whatItIs:
      'Custom web applications designed around your everyday business operations, accessible from any phone or computer.',
    whoNeedsIt:
      'Businesses outgrowing WhatsApp threads, Excel spreadsheets, and manual booking registers.',
    problemsSolved:
      'Centralises bookings, orders, customer logins, and payments into one organised dashboard your team can rely on.',
    features: [
      'Booking and appointment systems',
      'Class or batch management',
      'Product catalogues and order flows',
      'Payment integration support',
      'User authentication and admin dashboards',
    ],
    examples: 'Illustrative examples: tuition batch portal, salon booking app, wholesale order catalogue.',
    bg: 'bg-[#FCBF49]/40',
  },
  {
    id: 'custom-modules',
    num: '03',
    icon: Puzzle,
    title: 'Custom Modules',
    pricing: 'From ₹12,999 per module',
    whatItIs:
      'Focused software features built to plug into your website or web app when you need specific operational functionality.',
    whoNeedsIt:
      'Teams that already have a base site or package and want to automate one more part of their workflow.',
    problemsSolved:
      'Replaces disconnected spreadsheets and manual tracking with dedicated tools shaped around how your team actually works.',
    features: [
      'Client portals',
      'Inventory and stock management',
      'Reporting dashboards',
      'Third-party integrations',
      'Custom internal business tools',
    ],
    examples: 'Illustrative examples: repair status tracker, dealer inventory sheet, monthly sales summary.',
    bg: 'bg-[#F5F0D6]',
  },
  {
    id: 'content',
    num: '04',
    icon: Camera,
    title: 'Content & Social Media',
    pricing: 'Quoted according to project scope',
    whatItIs:
      'Practical visual content and social media management to keep your brand active and consistent online.',
    whoNeedsIt:
      'Businesses that need real photos, reels, and planned posts without hiring a full-time in-house media team.',
    problemsSolved:
      'Removes the guesswork of what to post and replaces blurry phone snapshots with clean, on-brand visuals.',
    features: [
      'Reels and social media posts',
      'Product photography',
      'Business and shop photography',
      'Content calendars',
      'Monthly performance reporting',
    ],
    examples: 'Illustrative examples: cafe launch shoot, product reel series, monthly Instagram calendar.',
    bg: 'bg-[#EAE2B7]',
  },
];

export const Services: React.FC = () => {
  return (
    <div className="bg-[#EAE2B7] grain-surface py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="max-w-3xl space-y-4">
          <CulturalBadge label="What We Build" />
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#003049] leading-tight">
            Services built for <span className="text-[#D95816]">real business work.</span>
          </h1>
          <p className="text-lg text-[#003049]/85 leading-relaxed">
            Four focused capabilities to help you get online, automate manual routines, and present
            your business clearly.
          </p>
        </div>

        <div className="space-y-10">
          {SERVICE_DETAILS.map((svc) => {
            const Icon = svc.icon;
            return (
              <article
                key={svc.id}
                id={svc.id}
                className={`card-editorial rounded-3xl p-8 md:p-10 ${svc.bg}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#003049] text-[#FCBF49] flex items-center justify-center border-2 border-[#003049]">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-display text-2xl font-bold text-[#D95816]">
                        {svc.num}
                      </span>
                    </div>

                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#003049]">
                      {svc.title}
                    </h2>
                    <p className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#003049] text-[#FCBF49]">
                      {svc.pricing}
                    </p>

                    <div className="space-y-3 text-sm sm:text-base text-[#003049]/90 leading-relaxed pt-2">
                      <p>
                        <strong>What it is:</strong> {svc.whatItIs}
                      </p>
                      <p>
                        <strong>Who needs it:</strong> {svc.whoNeedsIt}
                      </p>
                      <p>
                        <strong>What it solves:</strong> {svc.problemsSolved}
                      </p>
                      <p className="text-xs italic text-[#003049]/75">{svc.examples}</p>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-[#EAE2B7] border-2 border-[#003049] rounded-2xl p-6 space-y-4">
                    <h3 className="font-display font-bold text-lg text-[#003049]">
                      Key Capabilities
                    </h3>
                    <ul className="space-y-2.5 text-sm text-[#003049]/90">
                      {svc.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#D95816] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <Link
                        to={`/contact?service=${encodeURIComponent(svc.title)}`}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D95816] text-white font-semibold text-sm border-2 border-[#003049] hover:bg-[#B5440E] transition-colors"
                      >
                        Enquire about {svc.title}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
