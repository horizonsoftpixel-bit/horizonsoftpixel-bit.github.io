import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ApplicationsShowcase } from './components/ApplicationsShowcase';
import { Footer } from './components/Footer';
import { GamesShowcase } from './components/GamesShowcase';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { SupportSection } from './components/SupportSection';
import { CATALOGUE_ENTRIES } from './data/games';
import { AppRoute, resolveRoute, scrollToHash } from './lib/router';
import { ChickenBuddyPage } from './pages/ChickenBuddyPage';
import { LegalDocumentPage } from './pages/LegalDocumentPage';
import { TitleDetailPage } from './pages/TitleDetailPage';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => resolveRoute(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (route.kind === 'home' && window.location.hash) {
      requestAnimationFrame(() => {
        scrollToHash(window.location.hash, 'smooth');
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [route]);

  useEffect(() => {
    if (route.kind === 'title-detail') {
      const match = CATALOGUE_ENTRIES.find((item) => item.slug === route.slug);
      document.title = match
        ? `${match.title} — Horizon Soft Pixel`
        : 'Horizon Soft Pixel — Independent Gaming & Software Studio';
      return;
    }

    const titles: Record<Exclude<AppRoute['kind'], 'title-detail'>, string> = {
      home: 'Horizon Soft Pixel — Independent Gaming & Software Studio',
      'chicken-buddy': 'Chicken Buddy — Horizon Soft Pixel',
      'chicken-buddy-privacy': 'Privacy Policy — Chicken Buddy | Horizon Soft Pixel',
      'chicken-buddy-terms': 'Terms and Conditions — Chicken Buddy | Horizon Soft Pixel',
      'chicken-buddy-support': 'Game Support — Chicken Buddy | Horizon Soft Pixel',
    };
    document.title = titles[route.kind];
  }, [route]);

  const activeNavKey = (() => {
    if (route.kind === 'title-detail') {
      const match = CATALOGUE_ENTRIES.find((item) => item.slug === route.slug);
      return match?.category === 'application' ? 'applications' : 'games';
    }
    if (route.kind.startsWith('chicken-buddy')) {
      return 'games';
    }
    return 'home';
  })();

  return (
    <div className="min-h-screen bg-[#121316] text-zinc-100 flex flex-col">
      <Navbar currentRoute={activeNavKey} />

      {route.kind === 'home' && (
        <main className="flex-1">
          <HeroSection />
          <GamesShowcase />
          <ApplicationsShowcase />
          <AboutSection />
          <SupportSection />
        </main>
      )}

      {route.kind === 'chicken-buddy' && <ChickenBuddyPage />}
      {route.kind === 'chicken-buddy-privacy' && <LegalDocumentPage kind="privacy" />}
      {route.kind === 'chicken-buddy-terms' && <LegalDocumentPage kind="terms" />}
      {route.kind === 'chicken-buddy-support' && <LegalDocumentPage kind="support" />}
      {route.kind === 'title-detail' && <TitleDetailPage slug={route.slug} />}

      <Footer />
    </div>
  );
}
