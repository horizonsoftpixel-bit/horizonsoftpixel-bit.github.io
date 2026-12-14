import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CATALOGUE_ENTRIES, CatalogueCategory } from '../data/games';
import { navigateTo } from '../lib/router';
import { CatalogueArtwork } from './CatalogueArtwork';

type FilterTab = 'all' | CatalogueCategory;

export function GamesShowcase() {
  const [filter, setFilter] = useState<FilterTab>('all');

  const featuredGame = CATALOGUE_ENTRIES[0];

  const filteredEntries = CATALOGUE_ENTRIES.filter((entry) => {
    if (filter === 'all') return true;
    return entry.category === filter;
  });

  const gameCount = CATALOGUE_ENTRIES.filter((e) => e.category === 'game').length;
  const appCount = CATALOGUE_ENTRIES.filter((e) => e.category === 'application').length;

  return (
    <section id="games" className="py-20 sm:py-24 px-5 sm:px-8 bg-[#121316] border-b border-zinc-800">
      <div className="max-w-6xl mx-auto">
        {/* Featured Primary Game: Chicken Buddy */}
        <div className="mb-16">
          <div className="mb-6">
            <p className="text-xs font-medium uppercase tracking-wider text-[#e5a93b] mb-2">
              Featured Game
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Chicken Buddy
            </h2>
          </div>

          <article className="grid grid-cols-1 lg:grid-cols-12 bg-[#181a1f] border border-zinc-800 rounded-sm overflow-hidden">
            <div className="lg:col-span-7 aspect-video lg:aspect-auto lg:min-h-[360px] bg-[#121316] border-b lg:border-b-0 lg:border-r border-zinc-800 overflow-hidden">
              <CatalogueArtwork
                entry={featuredGame}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-zinc-400 mb-2">
                  <span className="text-[#e5a93b]">{featuredGame.status}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredGame.genre}</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  {featuredGame.title}
                </h3>

                <p className="text-sm text-zinc-300 leading-relaxed mb-5">
                  {featuredGame.description}
                </p>

                <dl className="grid grid-cols-2 gap-4 py-4 border-y border-zinc-800 text-sm">
                  <div>
                    <dt className="text-xs text-zinc-400">Levels & Worlds</dt>
                    <dd className="font-medium text-white mt-1 tabular-nums">
                      24 Levels · 4 Worlds
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-400">Platforms</dt>
                    <dd className="font-medium text-white mt-1">
                      {featuredGame.platforms.join(' & ')}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={featuredGame.detailRoute}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(featuredGame.detailRoute);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#121316] bg-[#e5a93b] hover:bg-[#f0b94d] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                {featuredGame.routes && (
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-zinc-400 pt-1">
                    <a
                      href={featuredGame.routes.support}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(featuredGame.routes!.support);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      Game Support
                    </a>
                    <a
                      href={featuredGame.routes.privacy}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(featuredGame.routes!.privacy);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      Privacy Policy
                    </a>
                    <a
                      href={featuredGame.routes.terms}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(featuredGame.routes!.terms);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      Terms & Conditions
                    </a>
                  </div>
                )}
              </div>
            </div>
          </article>
        </div>

        {/* Full Studio Catalogue Header + Category Filters */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 pb-6 border-b border-zinc-800">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
              Games & Applications Catalogue
            </h2>
            <p className="text-sm sm:text-base text-zinc-300">
              Upcoming titles across platformers, puzzles, traditional board and card games, and creative software.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-2 shrink-0"
            role="tablist"
            aria-label="Filter catalogue by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                filter === 'all'
                  ? 'bg-[#e5a93b] text-[#121316]'
                  : 'bg-[#181a1f] text-zinc-300 border border-zinc-800 hover:border-zinc-700 hover:text-white'
              }`}
            >
              All ({CATALOGUE_ENTRIES.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'game'}
              onClick={() => setFilter('game')}
              className={`px-4 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                filter === 'game'
                  ? 'bg-[#e5a93b] text-[#121316]'
                  : 'bg-[#181a1f] text-zinc-300 border border-zinc-800 hover:border-zinc-700 hover:text-white'
              }`}
            >
              Games ({gameCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'application'}
              onClick={() => setFilter('application')}
              className={`px-4 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                filter === 'application'
                  ? 'bg-[#e5a93b] text-[#121316]'
                  : 'bg-[#181a1f] text-zinc-300 border border-zinc-800 hover:border-zinc-700 hover:text-white'
              }`}
            >
              Applications ({appCount})
            </button>
          </div>
        </div>

        {/* Responsive Grid: 3 columns desktop, 2 tablet, 1 mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEntries.map((entry) => (
            <article
              key={entry.slug}
              className="group bg-[#181a1f] border border-zinc-800 rounded-sm overflow-hidden flex flex-col justify-between hover:border-zinc-600 transition-colors duration-150"
            >
              <div>
                {/* 16:9 Promotional Artwork */}
                <div className="aspect-video w-full bg-[#121316] border-b border-zinc-800 overflow-hidden">
                  <CatalogueArtwork
                    entry={entry}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Card Copy */}
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
                    <span className="text-zinc-400">{entry.genre}</span>
                    <span className="font-medium text-[#e5a93b]">{entry.status}</span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">
                    {entry.title}
                  </h3>

                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {entry.shortDescription}
                  </p>
                </div>
              </div>

              {/* Card Action Footer */}
              <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-4">
                <span className="text-xs text-zinc-400">
                  {entry.platforms.join(' · ')}
                </span>

                <a
                  href={entry.detailRoute}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(entry.detailRoute);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#121316] bg-[#e5a93b] hover:bg-[#f0b94d] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
