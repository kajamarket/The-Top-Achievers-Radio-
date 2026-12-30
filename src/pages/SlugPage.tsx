import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { SafeCoverImage } from '../components/RadioBrand';
import { NotFoundPage } from './NotFoundPage';
import {
  CATEGORIES,
  FEATURE_POSTS,
  getCategoryBySlug,
  getFeaturePostBySlug,
  getShowsByCategory,
} from '../data/radioData';

export function getStaticPaths(): string[] {
  return [
    ...FEATURE_POSTS.map((p) => `/${p.slug}`),
    ...CATEGORIES.map((c) => `/${c.slug}`),
  ];
}

export const SlugPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  if (!slug) return <NotFoundPage />;

  // 1. Check Feature Posts (/easy-to-listen-to-any-time-and-any-where/, -2/, -3/)
  const post = getFeaturePostBySlug(slug);
  if (post) {
    const others = FEATURE_POSTS.filter((p) => p.slug !== post.slug);
    return (
      <div className="bg-[#e9e9ec] py-12 md:py-16 px-5 md:px-8">
        <Seo
          title={post.title}
          description={post.excerpt}
          path={`/${post.slug}/`}
          type="article"
          breadcrumbs={[{ name: post.title, path: `/${post.slug}/` }]}
          article={{
            author: post.author,
            datePublished: post.date,
          }}
        />

        <article className="max-w-[820px] mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-7 sm:p-12 md:p-14">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.09em] text-[#17181c]/60 hover:text-[#17181c] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#17181c]/46 mb-3">
            {post.eyebrow} · {post.date} · {post.readingTime}
          </p>

          <h1 className="text-[32px] md:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#17181c] mb-6">
            {post.title}
          </h1>

          <div className="aspect-[16/9] rounded-[5px] overflow-hidden mb-9 bg-[#f4f4f6]">
            <SafeCoverImage
              src={post.coverUrl}
              alt={post.title}
              fallbackColor={post.accentColor}
              fallbackLabel={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-5 text-[16px] text-[#17181c]/80 leading-[1.8] max-w-[66ch]">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#17181c]/10">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-4">
              More Station Notes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  to={`/${item.slug}/`}
                  className="p-4 border border-[#17181c]/10 rounded-[4px] hover:border-[#17181c] transition-colors flex flex-col justify-between gap-2"
                >
                  <div className="text-[14px] font-extrabold text-[#17181c]">
                    {item.title}
                  </div>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#17181c]/55">
                    Read →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </div>
    );
  }

  // 2. Check Home Series Categories (/{slug}/)
  const category = getCategoryBySlug(slug);
  if (category) {
    const shows = getShowsByCategory(category.slug);
    return (
      <div className="bg-[#e9e9ec] py-12 md:py-16 px-5 md:px-8">
        <Seo
          title={category.name}
          description={category.description}
          path={`/${category.slug}/`}
          type="website"
          pageType="CollectionPage"
          breadcrumbs={[
            { name: 'Programs', path: '/programs/' },
            { name: category.name, path: `/${category.slug}/` },
          ]}
        />

        <div className="max-w-[1040px] mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-7 sm:p-12 md:p-14">
          <Link
            to="/programs/"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.09em] text-[#17181c]/60 hover:text-[#17181c] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Programs</span>
          </Link>

          <div className="pb-8 border-b border-[#17181c]/10 mb-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-2">
              Podcast Series
            </p>
            <h1 className="text-[32px] md:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#17181c] mb-3">
              {category.name}
            </h1>
            <p className="text-[16px] text-[#17181c]/68 max-w-2xl">
              {category.description}
            </p>
          </div>

          {shows.length === 0 ? (
            <div className="py-10 px-6 bg-[#f4f4f6] rounded-[4px] text-[14px] text-[#17181c]/60">
              No shows are currently listed in this series.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {shows.map((show) => (
                <Link
                  key={show.slug}
                  to={`/show/${show.slug}/`}
                  className="group flex gap-5 p-4 border border-[#17181c]/10 rounded-[5px] hover:border-[#17181c] transition-colors"
                >
                  <div className="w-24 h-24 rounded-[4px] overflow-hidden shrink-0">
                    <SafeCoverImage
                      src={show.coverUrl}
                      alt={show.title}
                      fallbackColor={show.spineColor}
                      fallbackLabel={show.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="min-w-0 flex flex-col justify-center">
                    <div className="font-mono text-[9.5px] text-[#17181c]/46 mb-1">
                      {show.showTimes}
                    </div>
                    <h2 className="text-[18px] font-extrabold text-[#17181c] mb-1 truncate">
                      {show.title}
                    </h2>
                    <p className="text-[13px] text-[#17181c]/65 line-clamp-2 mb-2">
                      {show.summary}
                    </p>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#17181c]">
                      <span>Open show</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return <NotFoundPage />;
};
