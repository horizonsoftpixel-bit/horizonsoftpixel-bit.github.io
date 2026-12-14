import { ArrowLeft, Mail } from 'lucide-react';
import { STUDIO_EMAIL } from '../data/studio';
import { navigateTo } from '../lib/router';

export type LegalDocKind = 'privacy' | 'terms' | 'support';

interface LegalDocumentPageProps {
  kind: LegalDocKind;
}

export function LegalDocumentPage({ kind }: LegalDocumentPageProps) {
  const isPrivacy = kind === 'privacy';
  const isTerms = kind === 'terms';
  const isSupport = kind === 'support';

  return (
    <main className="flex-1 bg-[#121316] text-zinc-200 py-12 sm:py-16 px-5 sm:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Breadcrumb & Legal Sub-navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-5 border-b border-zinc-800">
          <a
            href="/chicken-buddy/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/chicken-buddy/');
            }}
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-[#e5a93b]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Chicken Buddy</span>
          </a>

          <nav className="flex flex-wrap items-center gap-5 text-xs" aria-label="Chicken Buddy legal navigation">
            <a
              href="/chicken-buddy/privacy-policy.html"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/chicken-buddy/privacy-policy.html');
              }}
              className={isPrivacy ? 'text-[#e5a93b] font-semibold' : 'text-zinc-400 hover:text-white'}
            >
              Privacy Policy
            </a>
            <a
              href="/chicken-buddy/terms-and-conditions.html"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/chicken-buddy/terms-and-conditions.html');
              }}
              className={isTerms ? 'text-[#e5a93b] font-semibold' : 'text-zinc-400 hover:text-white'}
            >
              Terms & Conditions
            </a>
            <a
              href="/chicken-buddy/support.html"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/chicken-buddy/support.html');
              }}
              className={isSupport ? 'text-[#e5a93b] font-semibold' : 'text-zinc-400 hover:text-white'}
            >
              Support
            </a>
          </nav>
        </div>

        {isPrivacy && (
          <article className="space-y-7 leading-relaxed">
            <header className="space-y-5 pb-6 border-b border-zinc-800">
              <div>
                <p className="text-xs font-medium text-[#e5a93b] uppercase tracking-wider mb-2">
                  Horizon Soft Pixel · Official Approved Privacy Policy
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold text-white">
                  Privacy Policy — Chicken Buddy
                </h1>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 border border-zinc-800 bg-[#181a1f] rounded-sm text-sm text-zinc-300">
                <div>
                  <strong className="text-white">Developer:</strong> Horizon Soft Pixel
                </div>
                <div>
                  <strong className="text-white">Application:</strong> Chicken Buddy
                </div>
                <div>
                  <strong className="text-white">Package Name:</strong>{' '}
                  <code className="font-mono text-xs px-1.5 py-0.5 bg-[#121316] border border-zinc-700 rounded-sm text-[#e5a93b]">
                    com.horizonsoftpixel.chickenbuddy
                  </code>
                </div>
                <div>
                  <strong className="text-white">Effective Date:</strong> 14 December 2026
                </div>
              </div>
            </header>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                1. Introduction
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                Horizon Soft Pixel respects the privacy of its users, including children. This Privacy Policy explains how information is handled when you use Chicken Buddy.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Chicken Buddy is a family-friendly adventure game designed for children, teenagers and adults.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                2. Personal Information
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                Chicken Buddy does not require users to create an account or provide their name, email address, telephone number or residential address to play the game.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                We do not directly request access to users&apos; contacts, photographs, camera, microphone or precise location.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                3. Local Game Data
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                The application stores certain information locally on the user&apos;s device, including:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-zinc-300">
                <li>Game progress and completed levels.</li>
                <li>Stars, coins and virtual rewards.</li>
                <li>Unlocked characters and skins.</li>
                <li>Game settings and preferences.</li>
                <li>Age-category and privacy preferences.</li>
              </ul>
              <p className="text-sm sm:text-base text-zinc-300">
                This information is used to maintain gameplay progress and personalise game settings.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Clearing application data or uninstalling the application may permanently remove locally stored progress.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                4. Age Screening
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                Chicken Buddy uses a neutral age-screening mechanism (Under 13, 13–17, 18 or older, and Prefer Not to Say) to determine the appropriate privacy and advertising experience.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Users are not required to provide their identity, birth date or create an account. Only an anonymous age category is stored locally on the device to determine the applicable protections.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Users under 18 (Under 13, 13–17) and users whose age cannot be determined (Prefer Not to Say or unscreened) receive an ad-free restricted experience in which advertisements and advertising SDK activity are disabled.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                5. Advertising
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                For eligible adult users (18 or older) on Android, Chicken Buddy may display optional rewarded advertisements and periodic interstitial advertisements through Google AdMob, subject to applicable consent and privacy settings.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Depending on the adult user&apos;s eligibility, consent, applicable law and advertising configuration, Google may process information such as:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-zinc-300">
                <li>IP addresses and approximate location.</li>
                <li>Device and application information.</li>
                <li>Advertising interactions.</li>
                <li>Diagnostic and performance information.</li>
                <li>Device or advertising identifiers, where permitted.</li>
              </ul>
              <p className="text-sm sm:text-base text-zinc-300">
                Advertising information may be processed for advertisement delivery, measurement, fraud prevention and security.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Users under 18 (Under 13, 13–17) and users of unknown age do not receive advertisements, do not see advertisement reward prompts, and do not initialize or trigger advertising SDK activity. Advertising identifiers are not accessed or transmitted for these users.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Advertisements are not required to access the game&apos;s core adventure levels.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Google&apos;s privacy practices are described at:{' '}
                <a
                  href="https://policies.google.com/privacy"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-[#e5a93b] underline underline-offset-4 break-all"
                >
                  https://policies.google.com/privacy
                </a>
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Information about Google&apos;s use of data from partner applications is available at:{' '}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-[#e5a93b] underline underline-offset-4 break-all"
                >
                  https://policies.google.com/technologies/partner-sites
                </a>
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                6. Children&apos;s Privacy
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                Protecting children&apos;s privacy is an important part of Chicken Buddy.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                We do not knowingly collect children&apos;s personal information directly through the game.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                We disable advertisements and advertising SDK initialization for children, users under 18, and users of unknown age in accordance with applicable privacy requirements.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Parents or legal guardians who believe their child has provided personal information may contact us to request assistance or deletion, where applicable.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                7. Consent and Privacy Choices
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                Where required by applicable law, eligible users may be presented with privacy and advertising consent options.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Users may manage available privacy preferences through the application settings.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Declining optional advertising consent will not prevent access to core gameplay.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                8. Data Sharing
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                Horizon Soft Pixel does not sell personal information.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Third-party service providers may process information necessary to deliver permitted advertisements, maintain security and comply with applicable legal obligations.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Such processing is subject to the relevant provider&apos;s privacy policies and applicable laws.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                9. Data Retention and Deletion
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                Locally stored game information remains on the user&apos;s device until it is cleared or the application is uninstalled.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Information processed by third-party advertising providers is subject to their applicable retention policies.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Information voluntarily provided through support emails is retained only as reasonably necessary to respond to requests and fulfil legal obligations.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Users and parents may contact us regarding access, correction or deletion of personal information, where applicable.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                10. Data Security
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                We take reasonable measures to protect information associated with Chicken Buddy. However, no electronic storage or transmission method can guarantee absolute security.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                11. External Links
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                Advertisements or other permitted external links may lead to third-party websites or applications.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Horizon Soft Pixel is not responsible for the privacy practices of independently operated third-party services.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                12. International Data Processing
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                Third-party service providers may process permitted information in countries other than the user&apos;s country of residence, subject to applicable privacy requirements.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                13. Changes to This Privacy Policy
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                We may update this Privacy Policy to reflect changes in the application, advertising services or legal requirements.
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                Updated versions will be made available through our published Privacy Policy page.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                14. Contact Information
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                For privacy-related questions, parental requests or support, please contact:
              </p>
              <p className="text-sm sm:text-base text-zinc-300">
                <strong className="text-white">Horizon Soft Pixel</strong>
                <br />
                Email:{' '}
                <a href={`mailto:${STUDIO_EMAIL}`} className="text-[#e5a93b] underline underline-offset-4">
                  {STUDIO_EMAIL}
                </a>
                <br />
                Country: India
              </p>
            </section>

            <footer className="pt-6 border-t border-zinc-800 text-xs text-zinc-400">
              &copy; 2026 Horizon Soft Pixel. All rights reserved.
            </footer>
          </article>
        )}

        {isTerms && (
          <article className="space-y-7 leading-relaxed">
            <header>
              <p className="text-xs font-medium text-[#e5a93b] uppercase tracking-wider mb-2">
                Horizon Soft Pixel · Chicken Buddy
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                Terms and Conditions
              </h1>
              <p className="text-sm text-zinc-400">
                Governing access to Chicken Buddy and official Horizon Soft Pixel documentation pages.
              </p>
            </header>

            <div className="p-4 border border-[#e5a93b]/40 bg-[#181a1f] rounded-sm text-sm text-zinc-200">
              <strong className="text-[#e5a93b]">Pending Approval:</strong> Approved Terms and Conditions for Chicken Buddy are currently pending final owner approval and will be published here prior to public release. For inquiries, please contact{' '}
              <a href={`mailto:${STUDIO_EMAIL}`} className="text-[#e5a93b] underline underline-offset-4">
                {STUDIO_EMAIL}
              </a>.
            </div>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                1. Permitted Use
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                Chicken Buddy, including its artwork, level designs, characters, audio, and software code, is the intellectual property of Horizon Soft Pixel. Players are granted a personal, non-exclusive, non-transferable license to play on supported Android and browser platforms.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                2. Intellectual Property
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                All trademarks, visual assets, and brand marks associated with Horizon Soft Pixel and Chicken Buddy remain the property of Horizon Soft Pixel and may not be redistributed or modified without prior written consent.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                3. Availability
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                Chicken Buddy is currently listed as Coming Soon. Features, level details, and platform notes may be updated ahead of launch.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-white">
                4. Contact
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                For questions regarding these terms, contact{' '}
                <a href={`mailto:${STUDIO_EMAIL}`} className="text-[#e5a93b] underline underline-offset-4">
                  {STUDIO_EMAIL}
                </a>.
              </p>
            </section>
          </article>
        )}

        {isSupport && (
          <article className="space-y-7 leading-relaxed">
            <header>
              <p className="text-xs font-medium text-[#e5a93b] uppercase tracking-wider mb-2">
                Horizon Soft Pixel · Chicken Buddy
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                Game Support
              </h1>
              <p className="text-sm text-zinc-400">
                Direct assistance for Chicken Buddy across Android and browser platforms.
              </p>
            </header>

            <section className="p-6 border border-zinc-800 bg-[#181a1f] rounded-sm space-y-4">
              <h2 className="text-lg font-semibold text-white">
                Contact Support
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                For gameplay questions, bug reports, or platform compatibility inquiries, please email our team directly:
              </p>
              <a
                href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent('Chicken Buddy Support Request')}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#121316] bg-[#e5a93b] hover:bg-[#f0b94d] rounded-sm transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email {STUDIO_EMAIL}</span>
              </a>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-white">
                Details to Include
              </h2>
              <ul className="space-y-2 text-sm sm:text-base text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 bg-[#e5a93b] shrink-0" aria-hidden="true" />
                  <span>Your platform (Android device model or web browser).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 bg-[#e5a93b] shrink-0" aria-hidden="true" />
                  <span>The world and level number (Levels 01–24).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 bg-[#e5a93b] shrink-0" aria-hidden="true" />
                  <span>A short description of the issue.</span>
                </li>
              </ul>
            </section>
          </article>
        )}
      </div>
    </main>
  );
}
