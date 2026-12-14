import { ArrowLeft, ArrowRight, Mail } from 'lucide-react';
import { CATALOGUE_ENTRIES, CatalogueEntry } from '../data/games';
import { STUDIO_EMAIL } from '../data/studio';
import { navigateTo } from '../lib/router';
import { CatalogueArtwork } from '../components/CatalogueArtwork';

interface TitleDetailPageProps {
  slug: string;
}

export function TitleDetailPage({ slug }: TitleDetailPageProps) {
  const entry: CatalogueEntry =
    CATALOGUE_ENTRIES.find((item) => item.slug === slug) ?? CATALOGUE_ENTRIES[0];

  const relatedEntries = CATALOGUE_ENTRIES.filter((item) => item.slug !== entry.slug).slice(0, 3);

  return (
    <main className="flex-1 bg-[#121316] text-zinc-100 py-12 sm:py-16 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <a
          href="/#games"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('/', 'games');
          }}
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-[#e5a93b] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Catalogue</span>
        </a>

        {/* Primary Title Showcase */}
        <section className="bg-[#181a1f] border border-zinc-800 rounded-sm overflow-hidden mb-12">
          <div className="aspect-video w-full max-h-[500px] bg-[#121316] border-b border-zinc-800 overflow-hidden">
            <CatalogueArtwork
              entry={entry}
              eager
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-zinc-400 mb-2">
                  <span className="text-[#e5a93b]">{entry.status}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.category === 'application' ? 'Application' : 'Game'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.genre}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  {entry.title}
                </h1>
              </div>

              <p className="text-base text-zinc-200 leading-relaxed">
                {entry.description}
              </p>

              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                  Key Highlights
                </h2>
                <ul className="space-y-2.5 text-sm text-zinc-300">
                  {entry.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 bg-[#e5a93b] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Metadata & Support Sidebar */}
            <div className="lg:col-span-5 space-y-5">
              <dl className="p-5 bg-[#121316] border border-zinc-800 rounded-sm space-y-4 text-sm">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-zinc-800">
                  <dt className="text-zinc-400">Title</dt>
                  <dd className="font-medium text-white text-right">{entry.title}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-zinc-800">
                  <dt className="text-zinc-400">Genre</dt>
                  <dd className="font-medium text-white text-right">{entry.genre}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-zinc-800">
                  <dt className="text-zinc-400">Supported Platforms</dt>
                  <dd className="font-medium text-white text-right">{entry.platforms.join(', ')}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-zinc-400">Development Status</dt>
                  <dd className="font-semibold text-[#e5a93b] text-right">{entry.status}</dd>
                </div>
              </dl>

              <div className="p-5 bg-[#121316] border border-zinc-800 rounded-sm space-y-3">
                <h2 className="text-sm font-semibold text-white">
                  Support & Inquiries
                </h2>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  For questions or feedback about {entry.title}, contact Horizon Soft Pixel directly.
                </p>
                <a
                  href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(`${entry.title} Inquiry`)}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#121316] bg-[#e5a93b] hover:bg-[#f0b94d] rounded-sm transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Contact {STUDIO_EMAIL}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Browse More Titles */}
        <section>
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="text-xl font-bold text-white">
              More from Horizon Soft Pixel
            </h2>
            <a
              href="/#games"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/', 'games');
              }}
              className="text-xs font-medium text-[#e5a93b] hover:text-[#f0b94d]"
            >
              View All Titles
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedEntries.map((item) => (
              <article
                key={item.slug}
                className="bg-[#181a1f] border border-zinc-800 rounded-sm overflow-hidden flex flex-col justify-between hover:border-zinc-600 transition-colors"
              >
                <div>
                  <div className="aspect-video bg-[#121316] border-b border-zinc-800 overflow-hidden">
                    <CatalogueArtwork entry={item} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                      <span className="text-zinc-400">{item.genre}</span>
                      <span className="text-[#e5a93b] font-medium">{item.status}</span>
                    </div>
                    <h3 className="text-base font-bold text-white mb-1.5">{item.title}</h3>
                    <p className="text-xs text-zinc-300 leading-relaxed">{item.shortDescription}</p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <a
                    href={item.detailRoute}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.detailRoute);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e5a93b] hover:text-[#f0b94d]"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
