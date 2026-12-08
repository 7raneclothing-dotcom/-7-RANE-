import { QUALITY_PILLARS } from '../data/catalog';
import { FourCircles } from './FourCircles';

export function QualityStandardSection() {
  return (
    <section
      id="quality-identity"
      className="bg-dark-surface text-dark-on-surface py-16 lg:py-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-dark-outline-variant pb-10 mb-12">
          <div className="flex flex-col gap-4 max-w-2xl">
            <FourCircles
              filled={4}
              size="lg"
              theme="dark"
              label="7 RANE Four-Circle Quality Symbol"
            />
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-dark-on-surface text-balance">
              The Four-Circle Quality Standard
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              Stamped into every neck label, woven hangtag, and garment box—our four-circle mark
              certifies four non-negotiable benchmarks before a piece leaves our atelier.
            </p>
          </div>
          <span className="font-label text-label-md uppercase tracking-widest text-dark-on-surface-variant whitespace-nowrap shrink-0">
            CERTIFIED · 7 RANE ATELIER
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {QUALITY_PILLARS.map((pillar) => (
            <article
              key={pillar.roman}
              className="bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-dark-on-surface-variant">
                  {pillar.roman}
                </span>
                <FourCircles
                  filled={pillar.filledCircles}
                  size="md"
                  theme="dark"
                  label={`${pillar.filledCircles} of 4 circles`}
                />
              </div>
              <div>
                <h3 className="font-headline text-title-lg text-dark-on-surface mb-2">
                  {pillar.title}
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
