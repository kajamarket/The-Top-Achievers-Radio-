import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { BRAND, SHOWS, CATEGORIES } from '../data/radioData';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#e9e9ec] py-12 md:py-16 px-5 md:px-8">
      <Seo
        title="About"
        description={`Learn about ${BRAND.name}, our mission, and our 24/7 Christian online radio programming.`}
        path="/about/"
        type="website"
        pageType="AboutPage"
        breadcrumbs={[{ name: 'About', path: '/about/' }]}
      />

      <div className="max-w-[920px] mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-7 sm:p-12 md:p-16">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-3">
          About the Station
        </p>
        <h1 className="text-[36px] md:text-[48px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#17181c] mb-6">
          Christian radio designed for quiet focus and daily encouragement.
        </h1>
        <p className="text-[17px] text-[#17181c]/75 leading-relaxed max-w-2xl mb-10">
          {BRAND.name} brings worship, verse-by-verse Bible teaching, prayer, classic hymns, and honest conversation to listeners everywhere through one simple online broadcast.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-y border-[#17181c]/10 mb-10">
          <div>
            <div className="font-mono text-[28px] font-medium text-[#17181c] tabular-nums">
              {SHOWS.length}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#17181c]/50 mt-1">
              Regular Shows
            </div>
          </div>
          <div>
            <div className="font-mono text-[28px] font-medium text-[#17181c] tabular-nums">
              {CATEGORIES.length}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#17181c]/50 mt-1">
              Podcast Series
            </div>
          </div>
          <div>
            <div className="font-mono text-[28px] font-medium text-[#17181c] tabular-nums">
              24/7
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#17181c]/50 mt-1">
              Online Access
            </div>
          </div>
        </div>

        <div className="space-y-6 text-[15px] text-[#17181c]/78 leading-[1.75] max-w-[68ch]">
          <p>
            Part of the broader Top Achievers ministry network, our station exists to equip believers with uplifting music and clear, Scripture-centered teaching throughout the rhythm of every week—from early morning devotionals to late-night prayer companionship.
          </p>
          <p>
            The Record Wall interface lets you browse our entire catalog the way you would browse a living-room shelf: pull any spine off the ledge to view broadcast times, host details, call-in numbers, and archived episodes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 mt-12 pt-8 border-t border-[#17181c]/10">
          <Link
            to="/live-stream/"
            className="px-5 py-2.5 bg-[#17181c] text-white font-mono text-[11px] uppercase tracking-[0.09em] rounded-[4px] hover:bg-[#17181c]/85 transition-colors"
          >
            Listen Live
          </Link>
          <Link
            to="/schedule/"
            className="px-5 py-2.5 border border-[#17181c]/25 text-[#17181c] font-mono text-[11px] uppercase tracking-[0.09em] rounded-[4px] hover:border-[#17181c] transition-colors"
          >
            View Schedule
          </Link>
          <a
            href={BRAND.supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] uppercase tracking-[0.09em] text-[#17181c]/65 hover:text-[#17181c] underline underline-offset-4 ml-2"
          >
            Support ↗
          </a>
        </div>
      </div>
    </div>
  );
};
