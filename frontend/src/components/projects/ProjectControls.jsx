
import { ChevronLeft, ChevronRight } from "lucide-react";

const ProjectControls = ({
  activeIndex,
  totalProjects,
  onPrevious,
  onNext,
  onGoTo,
}) => {
  if (totalProjects === 0) return null;

  return (
    <div className="mx-auto mt-8 flex w-full max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
      {/* Project counter */}
      <div className="flex items-center gap-2 text-sm">
        <span className="font-bold tabular-nums text-amber-400">
          {String(activeIndex + 1).padStart(2, "0")}
        </span>

        <span className="text-gray-600">/</span>

        <span className="tabular-nums text-gray-500">
          {String(totalProjects).padStart(2, "0")}
        </span>

        <span className="ml-2 text-gray-500">Projects</span>
      </div>

      {/* Project indicators */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {Array.from({ length: totalProjects }, (_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onGoTo(index)}
            aria-label={`Go to project ${index + 1}`}
            aria-current={activeIndex === index ? "step" : undefined}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "w-8 bg-amber-400"
                : "w-2 bg-gray-600 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>

      {/* Previous / Next */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onPrevious}
          aria-label="Previous project"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:border-amber-400/40 hover:bg-amber-400/10 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next project"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:border-amber-400/40 hover:bg-amber-400/10 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default ProjectControls;
