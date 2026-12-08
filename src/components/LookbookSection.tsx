import { LOOKBOOK_POSTS } from '../data/catalog';
import type { LookbookPost } from '../types';
import { ResilientImage } from './ResilientImage';

interface LookbookSectionProps {
  onSelectLook: (post: LookbookPost) => void;
}

export function LookbookSection({ onSelectLook }: LookbookSectionProps) {
  return (
    <section className="py-16 lg:py-24 px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant tracking-widest">
            04. COMMUNITY
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-light-on-surface">
            @7RANE.OFFICIAL
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onSelectLook(LOOKBOOK_POSTS[0])}
          className="font-headline text-label-lg uppercase text-light-on-surface underline underline-offset-4 hover:text-light-on-surface-variant text-left cursor-pointer whitespace-nowrap shrink-0"
        >
          View Lookbook Archive
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {LOOKBOOK_POSTS.map((post) => (
          <button
            key={post.id}
            type="button"
            onClick={() => onSelectLook(post)}
            aria-label={`Open lookbook entry: ${post.alt}`}
            className="group aspect-square bg-light-surface-container-low overflow-hidden block relative text-left cursor-pointer"
          >
            <ResilientImage
              src={post.image}
              alt={post.alt}
              fallbackTitle="7 RANE"
              fallbackSubtitle="@7RANE.OFFICIAL"
              className="w-full h-full object-cover transition-transform duration-media-zoom group-hover:scale-[1.04]"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
