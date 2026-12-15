
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECT_CUBE_CONFIG } from "../../config/projectCube.config";

const ProjectControls = ({
  activeIndex,
  projectCount,
  onNext,
  onPrevious,
}) => {
  const { appearance } = PROJECT_CUBE_CONFIG;

  return (
    <div className="mt-10 flex flex-col items-center gap-6">

      {/* Navigation buttons and counter */}
      <div className="flex items-center justify-center gap-6">

        {appearance.showNavigationButtons && (
          <button
            onClick={onPrevious}
            aria-label="Previous project"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-gray-700 bg-gray-900/80 text-gray-300 transition-all duration-300 hover:border-amber-400 hover:text-amber-400"
          >
            <ChevronLeft size={22} />
          </button>
        )}

        {appearance.showProjectCounter && (
          <div className="min-w-24 text-center">
            <span className="text-2xl font-bold text-white tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="mx-2 text-gray-600">/</span>
            <span className="text-gray-400 tabular-nums">
              {String(projectCount).padStart(2, "0")}
            </span>
          </div>
        )}

        {appearance.showNavigationButtons && (
          <button
            onClick={onNext}
            aria-label="Next project"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-gray-700 bg-gray-900/80 text-gray-300 transition-all duration-300 hover:border-amber-400 hover:text-amber-400"
          >
            <ChevronRight size={22} />
          </button>
        )}

      </div>

      {/* Project indicators */}
      {appearance.showIndicators && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {Array.from({ length: projectCount }).map((_, index) => (
            <span
              key={index}
              aria-label={`Project ${index + 1}`}
              aria-current={activeIndex === index ? "step" : undefined}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                activeIndex === index
                  ? "w-8 bg-amber-400"
                  : "w-2 bg-gray-700"
              }`}
            />
          ))}
        </div>
      )}

    </div>
  );
};

export default ProjectControls;
