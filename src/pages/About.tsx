import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Users, Wrench, Handshake } from 'lucide-react';
import { CulturalBadge } from '../components/Ornamentals';
import { BUSINESS_INFO } from '../lib/whatsapp';

export const About: React.FC = () => {
  return (
    <div className="bg-[#EAE2B7] grain-surface py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="space-y-5">
          <CulturalBadge label="About Orin Studio" />
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#003049] leading-tight">
            A small, practical digital studio in{' '}
            <span className="text-[#D95816]">Ernakulam, Kerala.</span>
          </h1>
          <p className="text-lg text-[#003049]/85 leading-relaxed max-w-3xl">
            We build websites, web applications, business tools, and digital systems for businesses
            that still depend on manual processes—like WhatsApp threads, paper registers, Excel
            sheets, and disconnected customer records.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-editorial rounded-2xl bg-[#F5F0D6] p-8 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#003049] text-[#FCBF49] flex items-center justify-center">
              <Wrench className="w-6 h-6" />
            </div>
            <h2 className="font-display font-bold text-2xl text-[#003049]">Our Approach</h2>
            <p className="text-sm text-[#003049]/85 leading-relaxed">
              We don&apos;t sell technology simply because it sounds impressive. We take time to
              understand how your business actually operates, then build something practical that
              makes daily work easier for you and clearer for your customers.
            </p>
          </div>

          <div className="card-editorial rounded-2xl bg-[#FCBF49] p-8 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#003049] text-[#EAE2B7] flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <h2 className="font-display font-bold text-2xl text-[#003049]">Our Team</h2>
            <p className="text-sm text-[#003049]/90 leading-relaxed">
              Orin Studio is an eight-person team. You talk directly to the people designing and
              building your project—no bloated agency layers, no confusing handoffs, and no
              corporate outsourcing jargon.
            </p>
          </div>
        </div>

        <div className="card-editorial rounded-3xl bg-[#003049] text-[#EAE2B7] p-8 md:p-12 space-y-6">
          <div className="flex items-center gap-3 text-[#FCBF49]">
            <Handshake className="w-6 h-6" />
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
              What you can expect from us
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm leading-relaxed text-[#EAE2B7]/90">
            <div>
              <h3 className="font-display font-bold text-white text-base mb-1">
                Fixed scope &amp; clear pricing
              </h3>
              <p>You know what is included, what it costs, and how long it takes before we start.</p>
            </div>
            <div>
              <h3 className="font-display font-bold text-white text-base mb-1">
                Complete ownership
              </h3>
              <p>Your domain, accounts, and delivered code belong to you. No lock-in.</p>
            </div>
            <div>
              <h3 className="font-display font-bold text-white text-base mb-1">
                Mobile-first builds
              </h3>
              <p>Designed cleanly for phones first, since that&apos;s where most customers visit.</p>
            </div>
            <div>
              <h3 className="font-display font-bold text-white text-base mb-1">
                Honest post-launch support
              </h3>
              <p>Bugs in delivered features are fixed free for the life of the site.</p>
            </div>
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-[#F5F0D6] border-2 border-[#003049] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#D95816] font-semibold text-sm">
              <MapPin className="w-4 h-4" />
              Studio Location
            </div>
            <p className="font-display font-bold text-xl text-[#003049]">
              {BUSINESS_INFO.addressLines.join(', ')}
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D95816] text-white font-semibold border-2 border-[#003049] hover:bg-[#B5440E] transition-colors shrink-0"
          >
            Start a Conversation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
