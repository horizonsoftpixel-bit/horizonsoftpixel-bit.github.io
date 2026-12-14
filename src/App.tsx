import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ApplicationsShowcase } from './components/ApplicationsShowcase';
import { Footer } from './components/Footer';
import { GamesShowcase } from './components/GamesShowcase';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { SupportSection } from './components/SupportSection';
import { CATALOGUE_ENTRIES } from './data/games';
import { STUDIO_URL } from './data/studio';
import { AppRoute, resolveRoute, scrollToHash } from './lib/router';
import { ChickenBuddyPage } from './pages/ChickenBuddyPage';
import { LegalDocumentPage } from './pages/LegalDocumentPage';
import { TitleDetailPage } from './pages/TitleDetailPage';

const SITE_ORIGIN = STUDIO_URL.replace(/\/+$/, '');
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/src/assets/images/chicken_buddy_key_art_1797243454965.jpg`;

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string) {
  let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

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
    const meta = (() => {
      if (route.kind === 'title-detail') {
        const match = CATALOGUE_ENTRIES.find((item) => item.slug === route.slug);
        if (match) {
          return {
            title: `${match.title} — Horizon Soft Pixel`,
            description: match.shortDescription,
            canonical: `${SITE_ORIGIN}${match.detailRoute}`,
            image: match.keyArt ? `${SITE_ORIGIN}${match.keyArt}` : DEFAULT_OG_IMAGE,
          };
        }
      }

      const routeMeta: Record<
        Exclude<AppRoute['kind'], 'title-detail'>,
        { title: string; description: string; canonical: string; image: string }
      > = {
        home: {
          title: 'Horizon Soft Pixel — Independent Gaming & Software Studio',
          description:
            'Horizon Soft Pixel is an independent gaming and software development studio creating thoughtful games—including Chicken Buddy and Iron Wake—and practical software applications.',
          canonical: `${SITE_ORIGIN}/`,
          image: DEFAULT_OG_IMAGE,
        },
        'chicken-buddy': {
          title: 'Chicken Buddy — Horizon Soft Pixel',
          description:
            'Chicken Buddy is a family-friendly 2D platform adventure featuring 24 playable levels across four unique worlds. Coming soon to Android and browser.',
          canonical: `${SITE_ORIGIN}/chicken-buddy/`,
          image: DEFAULT_OG_IMAGE,
        },
        'chicken-buddy-privacy': {
          title: 'Privacy Policy — Chicken Buddy | Horizon Soft Pixel',
          description:
            'Official Privacy Policy for Chicken Buddy (com.horizonsoftpixel.chickenbuddy) by Horizon Soft Pixel.',
          canonical: `${SITE_ORIGIN}/chicken-buddy/privacy-policy.html`,
          image: DEFAULT_OG_IMAGE,
        },
        'chicken-buddy-terms': {
          title: 'Terms and Conditions — Chicken Buddy | Horizon Soft Pixel',
          description:
            'Official Terms and Conditions for Chicken Buddy (com.horizonsoftpixel.chickenbuddy) by Horizon Soft Pixel.',
          canonical: `${SITE_ORIGIN}/chicken-buddy/terms-and-conditions.html`,
          image: DEFAULT_OG_IMAGE,
        },
        'chicken-buddy-support': {
          title: 'Game Support — Chicken Buddy | Horizon Soft Pixel',
          description:
            'Official player support and contact resources for Chicken Buddy by Horizon Soft Pixel.',
          canonical: `${SITE_ORIGIN}/chicken-buddy/support.html`,
          image: DEFAULT_OG_IMAGE,
        },
      };

      return route.kind === 'title-detail' ? routeMeta.home : routeMeta[route.kind];
    })();

    document.title = meta.title;
    setCanonicalLink(meta.canonical);
    setMetaTag('name', 'description', meta.description);
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:url', meta.canonical);
    setMetaTag('property', 'og:image', meta.image);
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);
    setMetaTag('name', 'twitter:image', meta.image);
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
