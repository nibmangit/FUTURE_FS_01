import { useNavigate } from "react-router-dom";
import { ArrowDown } from "lucide-react";

import { newProjects } from "../data/projects";
import useProjectNavigation from "../hooks/useProjectNavigation";
import useProjectInteractions from "../hooks/useProjectInteractions";

import ProjectShowcase from "../components/projects/ProjectShowcase";
import ProjectControls from "../components/projects/ProjectControls";

const Projects = () => {
  const navigate = useNavigate();

  const {
    activeIndex,
    activeProject,
    rotationY,
    stepAngle,
    totalProjects,
    next,
    previous,
    goTo,
  } = useProjectNavigation(newProjects);

  const {
    containerRef,
    onTouchStart,
    onTouchEnd,
    onWheel,
  } = useProjectInteractions({
    next,
    previous,
    enabled: true,
  });

  const openProject = (project) => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <section
      id="projects"
      ref={containerRef}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onWheel={onWheel}
      className="relative mx-auto w-full max-w-7xl overflow-x-clip px-4 py-12 sm:px-6 lg:py-16"
    >
      {/* Section Heading */}
      <div className="mb-8 text-center sm:mb-10 lg:mb-12">
        <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-[0.3em] text-amber-400 sm:mb-3 sm:text-sm">
          My Work
        </span>

        <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          Featured <span className="text-amber-400">Projects</span>
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-400 sm:mt-4 sm:text-base sm:leading-7">
          Explore an interactive 3D cube of software projects across web
          development, full-stack systems, and practical digital tools.
        </p>
      </div>

      {/* 3D Cube Showcase & Navigation Controls */}
      {activeProject ? (
        <>
          <ProjectShowcase
            projects={newProjects}
            activeIndex={activeIndex}
            rotationY={rotationY}
            stepAngle={stepAngle}
            onOpen={openProject}
            onGoTo={goTo}
          />

          <ProjectControls
            activeIndex={activeIndex}
            totalProjects={totalProjects}
            onPrevious={previous}
            onNext={next}
            onGoTo={goTo}
          />
        </>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-gray-900/50 p-12 text-center">
          <p className="text-gray-400">No projects available yet.</p>
        </div>
      )}

      {/* Navigation Hint */}
      <div className="mt-6 text-center text-xs text-gray-500 sm:mt-8">
        Use ← → keys, swipe, horizontal scroll, or controls to rotate the cube
      </div>

      {/* Continue Scroll Link */}
      <div className="mt-6 flex justify-center sm:mt-8">
        <a
          href="#resume"
          className="group inline-flex items-center gap-2 text-xs text-gray-400 transition-colors hover:text-amber-400 sm:text-sm"
        >
          Continue exploring
          <ArrowDown
            size={15}
            className="transition-transform duration-300 group-hover:translate-y-1"
          />
        </a>
      </div>
    </section>
  );
};

export default Projects;
