import { STUDIO_EMAIL } from '../data/studio';
import { navigateTo } from '../lib/router';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0d0e11] border-t border-zinc-800 px-5 sm:px-8 py-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">
        <div className="max-w-sm">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="inline-flex items-center gap-2.5 text-base font-semibold text-white mb-3"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="2" y="2" width="9" height="9" fill="#E5A93B" />
              <rect x="13" y="2" width="9" height="9" fill="#52525B" />
              <rect x="2" y="13" width="9" height="9" fill="#3F3F46" />
              <rect x="13" y="13" width="9" height="9" fill="#F4F4F5" />
            </svg>
            <span>Horizon Soft Pixel</span>
          </a>
          <p className="text-sm text-zinc-400 leading-relaxed mb-4">
            Independent gaming and software development studio.
          </p>
          <a
            href={`mailto:${STUDIO_EMAIL}`}
            className="text-sm font-medium text-[#e5a93b] hover:text-[#f0b94d] transition-colors"
          >
            {STUDIO_EMAIL}
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
              Studio
            </div>
            <ul className="space-y-2.5 text-zinc-300">
              <li>
                <a
                  href="/#games"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/', 'games');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Games
                </a>
              </li>
              <li>
                <a
                  href="/#applications"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/', 'applications');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Applications
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/', 'contact');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
              Support & Legal
            </div>
            <ul className="space-y-2.5 text-zinc-300">
              <li>
                <a
                  href="/chicken-buddy/privacy-policy.html"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/chicken-buddy/privacy-policy.html');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/chicken-buddy/terms-and-conditions.html"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/chicken-buddy/terms-and-conditions.html');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Terms and Conditions
                </a>
              </li>
              <li>
                <a
                  href="/chicken-buddy/support.html"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/chicken-buddy/support.html');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
              Direct Email
            </div>
            <ul className="space-y-2.5 text-zinc-300">
              <li>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {STUDIO_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <span>© {currentYear} Horizon Soft Pixel. All rights reserved.</span>
        <span>Games & Software Studio</span>
      </div>
    </footer>
  );
}
