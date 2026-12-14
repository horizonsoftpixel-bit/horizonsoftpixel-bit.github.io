import { CATALOGUE_ENTRIES } from '../data/games';

export type AppRoute =
  | { kind: 'home' }
  | { kind: 'chicken-buddy' }
  | { kind: 'chicken-buddy-privacy' }
  | { kind: 'chicken-buddy-terms' }
  | { kind: 'chicken-buddy-support' }
  | { kind: 'title-detail'; slug: string };

export function resolveRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';

  if (
    normalized === '/chicken-buddy/privacy-policy.html' ||
    normalized === '/chicken-buddy/privacy-policy'
  ) {
    return { kind: 'chicken-buddy-privacy' };
  }
  if (
    normalized === '/chicken-buddy/terms-and-conditions.html' ||
    normalized === '/chicken-buddy/terms-and-conditions'
  ) {
    return { kind: 'chicken-buddy-terms' };
  }
  if (
    normalized === '/chicken-buddy/support.html' ||
    normalized === '/chicken-buddy/support'
  ) {
    return { kind: 'chicken-buddy-support' };
  }
  if (normalized === '/chicken-buddy' || normalized === '/chicken-buddy/index.html') {
    return { kind: 'chicken-buddy' };
  }

  if (normalized.startsWith('/games/')) {
    const slug = normalized
      .slice('/games/'.length)
      .replace(/\/index\.html$/, '');
    const match = CATALOGUE_ENTRIES.find((item) => item.slug === slug);
    if (match) {
      if (match.slug === 'chicken-buddy') {
        return { kind: 'chicken-buddy' };
      }
      return { kind: 'title-detail', slug: match.slug };
    }
  }

  return { kind: 'home' };
}

export function scrollToHash(hash?: string, behavior: ScrollBehavior = 'smooth') {
  const cleanHash = (hash ?? window.location.hash).replace(/^#/, '');
  if (cleanHash) {
    const el = document.getElementById(cleanHash);
    if (el) {
      el.scrollIntoView({ behavior });
      return true;
    }
  }
  return false;
}

export function navigateTo(path: string, hash?: string) {
  const targetHash = hash ? `#${hash}` : '';
  const targetUrl = `${path}${targetHash}`;
  const samePath =
    (window.location.pathname.replace(/\/+$/, '') || '/') ===
    (path.replace(/\/+$/, '') || '/');

  if (samePath) {
    if (window.location.hash !== targetHash) {
      window.history.pushState({}, '', targetUrl);
    }
    if (hash) {
      scrollToHash(hash, 'smooth');
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  window.history.pushState({}, '', targetUrl);
  window.dispatchEvent(new PopStateEvent('popstate'));
}
