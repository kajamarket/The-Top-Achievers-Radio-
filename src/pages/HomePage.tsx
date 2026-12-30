import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { RecordWallScene } from '../components/RecordWallScene';
import { SafeCoverImage } from '../components/RadioBrand';
import {
  BRAND,
  CATEGORIES,
  FEATURE_POSTS,
  getShowsByCategory,
} from '../data/radioData';

export const HomePage: React.FC = () => {
  return (
    <div className="bg-[#e9e9ec] text-[#17181c]">
      <Seo
        title={`${BRAND.name} — Record Wall`}
        description="The Top Achievers Radio is a Christian online radio station featuring live streaming, worship, Bible teaching, prayer, and 22 shows on an interactive Record Wall."
        path="/"
        type="website"
        pageType="WebPage"
      />

      {/* First Screen: Full-viewport Record Wall Scene */}
      <RecordWallScene isHome />

      {/* Below the Fold: Clean white wall-style editorial content */}
      <div className="bg-white border-t border-[#17181c]/10">
        {/* 3 Feature Posts with "Explore All" */}
        <section className="max-w-[1200px] mx-auto px-5 md:px-8 py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-[#17181c]/10">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-2">
                Featured Notes
              </p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#17181c]">
                Listening anywhere, anytime
              </h2>
            </div>

            <Link
              to="/archives/"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#17181c] border-b border-[#17181c] pb-1 hover:opacity-70 transition-opacity whitespace-nowrap"
            >
              <span>Explore All</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 items-stretch">
            {FEATURE_POSTS.map((post) => (
              <article key={post.slug} className="group flex flex-col">
                <Link
                  to={`/${post.slug}/`}
                  className="block aspect-[4/3] rounded-[4px] overflow-hidden bg-[#f4f4f6] mb-5"
                >
                  <SafeCoverImage
                    src={post.coverUrl}
                    alt={post.title}
                    fallbackColor={post.accentColor}
                    fallbackLabel={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#17181c]/46 mb-2">
                  {post.date} · {post.readingTime}
                </div>

                <h3 className="text-[19px] font-extrabold tracking-[-0.02em] leading-[1.2] text-[#17181c] mb-2.5">
                  <Link
                    to={`/${post.slug}/`}
                    className="hover:opacity-70 transition-opacity"
                  >
                    {post.title}
                  </Link>
                </h3>

                <p className="text-[14px] text-[#17181c]/68 leading-relaxed flex-1">
                  {post.excerpt}
                </p>

                <Link
                  to={`/${post.slug}/`}
                  className="inline-flex items-center gap-1 mt-5 font-mono text-[10px] uppercase tracking-[0.09em] text-[#17181c] hover:opacity-65 transition-opacity"
                >
                  <span>Read note</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Podcast Series: 10 Category Cards with "Episodes" */}
        <section className="max-w-[1200px] mx-auto px-5 md:px-8 pb-20 md:pb-24">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-[#17181c]/10">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-2">
                Podcast Series
              </p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#17181c]">
                Ten curated series across the week
              </h2>
            </div>

            <Link
              to="/programs/"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#17181c] border-b border-[#17181c] pb-1 hover:opacity-70 transition-opacity whitespace-nowrap"
            >
              <span>All Programs</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-10">
            {CATEGORIES.map((cat) => {
              const showCount = getShowsByCategory(cat.slug).length;
              return (
                <article
                  key={cat.slug}
                  className="group flex flex-col border-b border-[#17181c]/10 pb-6"
                >
                  <Link
                    to={`/${cat.slug}/`}
                    className="block aspect-square rounded-[4px] overflow-hidden mb-4 bg-[#f4f4f6]"
                    style={{
                      boxShadow: '0 14px 26px -18px rgba(42, 30, 92, 0.45)',
                    }}
                  >
                    <SafeCoverImage
                      src={cat.coverUrl}
                      alt={cat.name}
                      fallbackColor={cat.accentColor}
                      fallbackLabel={cat.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </Link>

                  <h3 className="text-[14px] font-extrabold tracking-[-0.015em] leading-[1.25] text-[#17181c] mb-1.5">
                    <Link
                      to={`/${cat.slug}/`}
                      className="hover:opacity-70 transition-opacity"
                    >
                      {cat.name}
                    </Link>
                  </h3>

                  <p className="text-[12.5px] text-[#17181c]/60 leading-snug flex-1 mb-4">
                    {cat.description}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="font-mono text-[9.5px] text-[#17181c]/46 tabular-nums">
                      {showCount} {showCount === 1 ? 'show' : 'shows'}
                    </span>
                    <Link
                      to={`/${cat.slug}/`}
                      className="font-mono text-[10px] uppercase tracking-[0.09em] font-medium text-[#17181c] hover:opacity-65 transition-opacity whitespace-nowrap"
                    >
                      Episodes →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
