import { HERO_IMAGE } from '../data/catalog';
import { FourCircles } from './FourCircles';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section className="relative bg-dark-surface text-dark-on-surface overflow-hidden">
      <div className="relative min-h-[620px] lg:min-h-[760px] flex items-end lg:items-center">
        <ResilientImage
          src={HERO_IMAGE}
          alt="7 RANE oversized matte black heavyweight t-shirt editorial campaign"
          className="absolute inset-0 w-full h-full object-cover object-center"
          fallbackTitle="7 RANE · 3YI"
          fallbackSubtitle="SERIES 01 HEAVYWEIGHT ARCHIVE"
          darkFallback
        />

        {/* Directional scrims for guaranteed WCAG text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark-surface-container-lowest/95 via-dark-surface-container-lowest/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest/90 via-dark-surface-container-lowest/40 to-transparent lg:hidden" />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <div className="max-w-2xl flex flex-col gap-6">
            {/* Brand Stamp & 4-Circle Mark */}
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-display text-title-lg tracking-widest uppercase text-dark-on-surface">
                7 RANE
              </span>
              <span className="h-px w-8 bg-dark-outline" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-widest text-dark-on-surface">
                3YI · DROP 01
              </span>
              <FourCircles
                filled={4}
                size="sm"
                theme="dark"
                label="Four-Circle Quality Identity"
              />
            </div>

            {/* Headline */}
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl uppercase text-dark-on-surface text-balance">
              YOUR YEAR.
              <br />
              YOUR IDENTITY.
            </h1>

            {/* Subheading */}
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Built for individuality. Designed for everyday life. Heavyweight 320 GSM combed cotton
              engineered with an architectural drop-shoulder silhouette.
            </p>

            {/* Primary CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#new-collection"
                className="inline-flex items-center justify-center bg-light-surface-container-lowest text-light-on-surface px-10 py-4 rounded-none uppercase tracking-widest transition-colors duration-state-change hover:bg-light-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-surface-container-lowest whitespace-nowrap shrink-0"
              >
                <span className="font-headline text-label-lg">SHOP NOW</span>
              </a>
              <a
                href="#brand-story"
                className="inline-flex items-center justify-center border border-dark-outline text-dark-on-surface px-8 py-4 rounded-none uppercase tracking-widest transition-colors duration-state-change hover:bg-dark-surface-container-high whitespace-nowrap shrink-0"
              >
                <span className="font-headline text-label-lg">OUR PHILOSOPHY</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
