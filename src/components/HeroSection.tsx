import { ArrowRight } from 'lucide-react';
import { CATALOGUE_ENTRIES } from '../data/games';
import { navigateTo } from '../lib/router';
import { CatalogueArtwork } from './CatalogueArtwork';

export function HeroSection() {
  const featuredGame = CATALOGUE_ENTRIES[0];

  return (
    <section id="home" className="relative bg-[#121316] border-b border-zinc-800">
      <div className="relative min-h-[500px] sm:min-h-[560px] lg:min-h-[620px] flex items-center overflow-hidden">
        {/* Cinematic Chicken Buddy Promotional Banner Artwork */}
        <div className="absolute inset-0">
          <CatalogueArtwork
            entry={featuredGame}
            eager
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#121316]/95 via-[#121316]/72 to-[#121316]/20"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#121316] via-transparent to-[#121316]/35"
            aria-hidden="true"
          />
        </div>

        {/* Hero Copy & Primary Rectangular CTA */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#e5a93b] mb-3">
              Horizon Soft Pixel · Featured Upcoming Release
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight mb-4">
              Chicken Buddy
            </h1>

            <p className="text-base sm:text-lg text-zinc-200 leading-relaxed mb-8">
              An independent studio crafting approachable games and practical software. Guide a brave hen through 24 handcrafted levels across four worlds to rescue lost baby chicks.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#games"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/', 'games');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#121316] bg-[#e5a93b] hover:bg-[#f0b94d] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5a93b]"
              >
                <span>Explore Games</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={featuredGame.detailRoute}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(featuredGame.detailRoute);
                }}
                className="inline-flex items-center px-6 py-3 text-sm font-medium text-white bg-[#181a1f]/90 hover:bg-[#22252c] border border-zinc-700 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
              >
                View Game Details
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
