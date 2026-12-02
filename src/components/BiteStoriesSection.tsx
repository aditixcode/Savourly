import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { BITE_STORIES } from '../data/stories';
import { FoodImage } from './FoodImage';

export function BiteStoriesSection() {
  const navigate = useNavigate();

  return (
    <section className="bg-[#E8EDE5]/65 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
              <BookOpen className="h-3.5 w-3.5" />
              The Savour Edit
            </span>
            <h2 className="mt-1 font-display text-[30px] font-bold tracking-tight text-[#252923] sm:text-[36px]">
              Every dish has a story.
            </h2>
            <p className="mt-1 text-sm text-[#596154]">
              Curated signature dishes, hidden restaurants, regional favourites, and stories from local kitchens
            </p>
          </div>
          <Link
            to="/stories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174C3C] transition-colors hover:text-[#103A2D]"
          >
            <span>Read The Savour Edit</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {BITE_STORIES.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() =>
                navigate(`/stories/${story.slug}`, { state: { story } })
              }
              className="group flex flex-col overflow-hidden rounded-[20px] border border-[#DCE3D8] bg-white text-left shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-[#A8C686] hover:shadow-card-hover"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <FoodImage
                  src={story.image}
                  alt={story.title}
                  className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-lg bg-[#E6B88A] px-2.5 py-1 text-[11px] font-bold text-[#252923]">
                  {story.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#596154]">
                  <span>{story.publishedAt}</span>
                  <span>•</span>
                  <span>{story.readTime}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#252923] transition-colors group-hover:text-[#174C3C]">
                  {story.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#596154]">
                  {story.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[#DCE3D8]/80 pt-4 text-xs font-semibold text-[#174C3C] mt-4">
                  <span>Featuring {story.featuredKitchen}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

