
import { useNavigate } from "react-router-dom";
import { ArrowDown } from "lucide-react";

import { newProjects } from "../data/projects";
import useProjectNavigation from "../hooks/useProjectNavigation";
import ProjectShowcase from "../components/projects/ProjectShowcase";
import ProjectControls from "../components/projects/ProjectControls";

const Projects = () => {
  const navigate = useNavigate();

  const {
    activeIndex,
    activeProject,
    direction,
    totalProjects,
    next,
    previous,
    goTo,
  } = useProjectNavigation(newProjects);

  const openProject = (project) => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <div className="mx-auto w-full max-w-7xl">
      {/* Section heading */}
      <div className="mb-12 text-center">
        <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
          My Work
        </span>

        <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          Featured <span className="text-amber-400">Projects</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
          A collection of projects showcasing my experience in software
          development, problem-solving, and building practical digital
          solutions.
        </p>
      </div>

      {/* Project showcase */}
      {activeProject ? (
        <>
          <ProjectShowcase
            project={activeProject}
            index={activeIndex}
            direction={direction}
            onOpen={openProject}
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

      {/* Scroll hint */}
      <div className="mt-14 flex justify-center">
        <a
          href="#resume"
          className="group inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-amber-400"
        >
          Continue exploring
          <ArrowDown
            size={15}
            className="transition-transform duration-300 group-hover:translate-y-1"
          />
        </a>
      </div>
    </div>
  );
};

export default Projects;
