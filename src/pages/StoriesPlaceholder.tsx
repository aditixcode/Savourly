import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, ArrowRight } from 'lucide-react';
import { BITE_STORIES } from '../data/stories';
import { BiteStory } from '../types';
import { FoodImage } from '../components/FoodImage';

export function StoriesPlaceholder() {
  const { slug } = useParams<{ slug?: string }>();
  const location = useLocation();
  const stateStory = (location.state as { story?: BiteStory } | null)?.story;

  const activeStory =
    stateStory ?? (slug ? BITE_STORIES.find((s) => s.slug === slug) : undefined);

  if (activeStory) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <article className="overflow-hidden rounded-[20px] border border-[#DCE3D8] bg-white shadow-card">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <FoodImage src={activeStory.image} alt={activeStory.title} className="h-full w-full" />
          </div>
          <div className="p-7 sm:p-10">
            <span className="inline-block rounded-lg bg-[#E6B88A] px-2.5 py-1 text-xs font-bold text-[#252923]">
              {activeStory.category}
            </span>
            <p className="mt-3 text-xs font-medium text-[#596154]">
              {activeStory.publishedAt} • {activeStory.readTime}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-[#252923] sm:text-4xl">
              {activeStory.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#596154]">
              {activeStory.excerpt}
            </p>
            <p className="mt-4 rounded-2xl border border-[#DCE3D8] bg-[#F7F5EB] p-4 text-xs leading-relaxed text-[#596154]">
              Every dish has a story. Full editorial dispatch view for <strong>{activeStory.featuredKitchen}</strong> will expand in the upcoming The Savour Edit publication milestone.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-xl bg-[#174C3C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#103A2D]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Homepage
              </Link>
              <Link
                to={`/restaurant/${activeStory.restaurantId}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#174C3C]/30 bg-white px-5 py-3 text-sm font-semibold text-[#174C3C] hover:border-[#174C3C] hover:bg-[#E8EDE5]/60"
              >
                Visit {activeStory.featuredKitchen}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE3D8] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
            <BookOpen className="h-3.5 w-3.5" />
            The Savour Edit
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#252923] sm:text-4xl">
            Every dish has a story.
          </h1>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#174C3C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#103A2D]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Homepage
        </Link>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {BITE_STORIES.map((story) => (
          <Link
            key={story.id}
            to={`/stories/${story.slug}`}
            state={{ story }}
            className="group flex flex-col overflow-hidden rounded-[20px] border border-[#DCE3D8] bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-[#A8C686] hover:shadow-card-hover"
          >
            <div className="aspect-[16/10] w-full overflow-hidden">
              <FoodImage src={story.image} alt={story.title} className="h-full w-full" />
            </div>
            <div className="p-5">
              <span className="text-xs font-semibold text-[#174C3C]">{story.category}</span>
              <h2 className="mt-1.5 font-display text-lg font-bold text-[#252923] group-hover:text-[#174C3C]">
                {story.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-xs text-[#596154]">{story.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

