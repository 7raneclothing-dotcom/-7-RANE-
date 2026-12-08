import { STORY_IMAGE } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export function BrandStorySection() {
  return (
    <section
      id="brand-story"
      className="py-16 lg:py-24 px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-6 aspect-[4/3] bg-light-surface-container-low overflow-hidden">
          <ResilientImage
            src={STORY_IMAGE}
            alt="Close-up of 7 RANE 320 GSM combed cotton and double-needle seam construction"
            fallbackTitle="7 RANE ATELIER"
            fallbackSubtitle="320 GSM COMBED COTTON"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-6 flex flex-col gap-6">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant tracking-widest">
            03. BRAND PHILOSOPHY
          </span>
          <h2 className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-light-on-surface text-balance">
            Quality over quantity.
            <br />
            Comfort before profit.
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            7 RANE was founded on a simple conviction: everyday essentials should carry the
            weight, poise, and permanence of luxury tailoring. We reject disposable seasonal trends
            in favor of timeless silhouettes, dense custom-knitted fabrics, and accessible
            craftsmanship.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-light-outline-variant">
            <div>
              <p className="font-headline text-title-lg text-light-on-surface tabular-nums">
                320 GSM
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Heavyweight combed cotton
              </p>
            </div>
            <div>
              <p className="font-headline text-title-lg text-light-on-surface">3YI</p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Your Year. Your Identity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
