import { ArrowLeft } from 'lucide-react';
import { CATALOGUE_ENTRIES } from '../data/games';
import { STUDIO_EMAIL } from '../data/studio';
import { navigateTo } from '../lib/router';
import { CatalogueArtwork } from '../components/CatalogueArtwork';

export function ChickenBuddyPage() {
  const game = CATALOGUE_ENTRIES[0];
  const worlds = game.worlds ?? [];

  return (
    <main className="flex-1 bg-[#121316] text-zinc-100 py-12 sm:py-16 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('/');
          }}
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-[#e5a93b] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </a>

        {/* Main Game Overview Card */}
        <section className="bg-[#181a1f] border border-zinc-800 rounded-sm overflow-hidden mb-12">
          <div className="relative h-[260px] sm:h-[380px] lg:h-[440px] border-b border-zinc-800">
            <CatalogueArtwork
              entry={game}
              eager
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#181a1f] via-[#181a1f]/35 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-zinc-300 mb-2">
                <span className="text-[#e5a93b]">{game.status}</span>
                <span aria-hidden="true">·</span>
                <span>{game.genre}</span>
                <span aria-hidden="true">·</span>
                <span>{game.platforms.join(', ')}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                {game.title}
              </h1>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-base text-zinc-200 leading-relaxed">
                {game.description}
              </p>

              <ul className="space-y-2.5 text-sm text-zinc-300">
                {game.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 bg-[#e5a93b] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="/chicken-buddy/support.html"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/chicken-buddy/support.html');
                  }}
                  className="px-5 py-2.5 text-sm font-semibold text-[#121316] bg-[#e5a93b] hover:bg-[#f0b94d] rounded-sm transition-colors"
                >
                  Game Support
                </a>
                <a
                  href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent('Chicken Buddy Inquiry')}`}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#121316] hover:bg-zinc-800 border border-zinc-700 rounded-sm transition-colors"
                >
                  Contact Studio
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4 content-start">
              <div className="p-4 bg-[#121316] border border-zinc-800 rounded-sm">
                <div className="font-mono text-2xl font-semibold text-white tabular-nums">
                  {game.levelCount}
                </div>
                <div className="text-xs text-zinc-400 mt-1">Playable Levels</div>
              </div>
              <div className="p-4 bg-[#121316] border border-zinc-800 rounded-sm">
                <div className="font-mono text-2xl font-semibold text-white tabular-nums">
                  0{game.worldCount}
                </div>
                <div className="text-xs text-zinc-400 mt-1">Unique Worlds</div>
              </div>
              <div className="p-4 bg-[#121316] border border-zinc-800 rounded-sm">
                <div className="text-sm font-semibold text-white">
                  {game.platforms.join(' & ')}
                </div>
                <div className="text-xs text-zinc-400 mt-1">Supported Platforms</div>
              </div>
              <div className="p-4 bg-[#121316] border border-zinc-800 rounded-sm">
                <div className="text-sm font-semibold text-[#e5a93b]">
                  {game.status}
                </div>
                <div className="text-xs text-zinc-400 mt-1">Release Status</div>
              </div>
            </div>
          </div>
        </section>

        {/* Four Unique Worlds */}
        <section className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">
                Four Unique Worlds
              </h2>
              <p className="text-sm text-zinc-400">
                24 playable levels divided across four distinct environments.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {worlds.map((world) => (
              <div
                key={world.id}
                className="p-6 bg-[#181a1f] border border-zinc-800 rounded-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-zinc-400 mb-2">
                    <span className="font-medium text-[#e5a93b]">World {world.index}</span>
                    <span className="font-mono tabular-nums">{world.levelRange}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {world.name}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{world.summary}</p>
                </div>
                <div className="pt-3 border-t border-zinc-800 text-xs text-zinc-400 flex items-center justify-between gap-2">
                  <span>Obstacles</span>
                  <span className="text-zinc-200">{world.hazards}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Documentation Links */}
        <section className="p-6 sm:p-8 bg-[#181a1f] border border-zinc-800 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Support & Legal Documentation
            </h2>
            <p className="text-sm text-zinc-400 mt-1">
              Questions or feedback can be sent to {STUDIO_EMAIL}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
            <a
              href="/chicken-buddy/support.html"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/chicken-buddy/support.html');
              }}
              className="px-4 py-2 rounded-sm bg-[#121316] hover:bg-zinc-800 border border-zinc-700 text-white transition-colors"
            >
              Support
            </a>
            <a
              href="/chicken-buddy/privacy-policy.html"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/chicken-buddy/privacy-policy.html');
              }}
              className="px-4 py-2 rounded-sm bg-[#121316] hover:bg-zinc-800 border border-zinc-700 text-zinc-200 hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/chicken-buddy/terms-and-conditions.html"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/chicken-buddy/terms-and-conditions.html');
              }}
              className="px-4 py-2 rounded-sm bg-[#121316] hover:bg-zinc-800 border border-zinc-700 text-zinc-200 hover:text-white transition-colors"
            >
              Terms & Conditions
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
