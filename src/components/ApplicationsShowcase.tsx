import { ArrowRight } from 'lucide-react';
import { CATALOGUE_ENTRIES } from '../data/games';
import { UPCOMING_APPLICATION_AREAS } from '../data/studio';
import { navigateTo } from '../lib/router';
import { CatalogueArtwork } from './CatalogueArtwork';

export function ApplicationsShowcase() {
  const artSozo = CATALOGUE_ENTRIES.find((item) => item.slug === 'artsozo');

  return (
    <section id="applications" className="py-20 sm:py-24 px-5 sm:px-8 bg-[#15171c] border-b border-zinc-800">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
            Our Applications
          </h2>
          <p className="text-base text-zinc-300 leading-relaxed">
            Alongside our games, Horizon Soft Pixel develops creative applications, productivity utilities, and practical software products.
          </p>
        </div>

        {/* Highlighted Upcoming Application: ArtSozo */}
        {artSozo && (
          <article className="mb-8 grid grid-cols-1 lg:grid-cols-12 bg-[#1a1c22] border border-zinc-800 rounded-sm overflow-hidden">
            <div className="lg:col-span-5 aspect-video lg:aspect-auto bg-[#121316] border-b lg:border-b-0 lg:border-r border-zinc-800 overflow-hidden">
              <CatalogueArtwork
                entry={artSozo}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-zinc-400 mb-2">
                  <span className="text-[#e5a93b]">{artSozo.status}</span>
                  <span aria-hidden="true">·</span>
                  <span>{artSozo.genre}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5">
                  {artSozo.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {artSozo.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-800">
                <span className="text-xs text-zinc-400">
                  {artSozo.platforms.join(' · ')}
                </span>
                <a
                  href={artSozo.detailRoute}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(artSozo.detailRoute);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#121316] bg-[#e5a93b] hover:bg-[#f0b94d] rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {UPCOMING_APPLICATION_AREAS.map((area) => (
            <div
              key={area.id}
              className="p-6 sm:p-7 bg-[#1a1c22] border border-zinc-800 rounded-sm flex flex-col justify-between gap-5 hover:border-zinc-700 transition-colors duration-150"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-zinc-400 mb-3">
                  <span>{area.category}</span>
                  <span className="text-[#e5a93b] font-medium">{area.status}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2.5">
                  {area.title}
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {area.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
