import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { CulturalBadge } from '../components/Ornamentals';

const FAQ_CATEGORIES = [
  {
    category: 'Pricing & Payment',
    items: [
      {
        q: 'Why is the Founding Client offer cheaper?',
        a: 'We are offering reduced pricing to our first ten clients as we build real business relationships, case studies, and referrals. The exact same scope, delivery, and support apply.',
      },
      {
        q: 'How do payments work?',
        a: 'Projects are split 50% upfront and 50% at go-live. Custom projects above ₹50,000 can be split into three payments.',
      },
      {
        q: 'Are domain, hosting, and SSL included in the package price?',
        a: 'No. Domain, hosting, SSL, and other third-party provider charges are billed at actual cost directly to your account.',
      },
    ],
  },
  {
    category: 'Process & Delivery',
    items: [
      {
        q: 'How long does it take to build a website?',
        a: 'Starter websites take 2–3 weeks from receipt of the required content. Standard packages take 4–5 weeks, and Premium web apps take 6–8 weeks.',
      },
      {
        q: 'Will I know the exact scope and price before you start?',
        a: 'Yes. We work on a fixed-scope, fixed-price model so you understand what is included, what it costs, and how long it takes before development begins.',
      },
      {
        q: 'Do I own my website and code after launch?',
        a: 'Yes. Upon completion, we hand over full ownership of your domain, accounts, and delivered code without locking you into proprietary systems.',
      },
    ],
  },
  {
    category: 'Support & Changes',
    items: [
      {
        q: 'What happens if something breaks after go-live?',
        a: 'Bugs in delivered features are fixed free for the life of the site. New features or changes outside the original scope are quoted separately.',
      },
      {
        q: 'Do you offer optional ongoing support?',
        a: 'Yes. Optional annual support plans are available: ₹2,999/year for Starter, ₹5,999/year for Standard, and ₹11,999/year for Premium.',
      },
    ],
  },
];

export const FAQ: React.FC = () => {
  const [openKey, setOpenKey] = useState<string | null>('Pricing & Payment-0');

  return (
    <div className="bg-[#EAE2B7] grain-surface py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4">
          <CulturalBadge label="Frequently Asked Questions" />
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#003049]">
            Straight answers, <span className="text-[#D95816]">no fine print.</span>
          </h1>
          <p className="text-lg text-[#003049]/85">
            Common questions about our packages, timelines, ownership, and support.
          </p>
        </div>

        <div className="space-y-10">
          {FAQ_CATEGORIES.map((cat) => (
            <div key={cat.category} className="space-y-4">
              <h2 className="font-display font-bold text-2xl text-[#003049] border-b-2 border-[#003049] pb-2">
                {cat.category}
              </h2>
              <div className="space-y-3">
                {cat.items.map((item, idx) => {
                  const key = `${cat.category}-${idx}`;
                  const isOpen = openKey === key;
                  return (
                    <div
                      key={key}
                      className="rounded-2xl bg-[#F5F0D6] border-2 border-[#003049] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenKey(isOpen ? null : key)}
                        aria-expanded={isOpen}
                        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-display font-bold text-base sm:text-lg text-[#003049] hover:bg-[#FCBF49]/30 transition-colors"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 text-[#D95816] transition-transform ${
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
          ))}
        </div>

        <div className="p-8 rounded-2xl bg-[#003049] text-[#EAE2B7] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-2xl text-white">Still have a question?</h3>
            <p className="text-sm text-[#EAE2B7]/80 mt-1">
              Drop us two lines and we&apos;ll reply directly.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D95816] text-white font-semibold border-2 border-[#FCBF49] hover:bg-[#B5440E] shrink-0"
          >
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
