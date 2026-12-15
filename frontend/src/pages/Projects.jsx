import { useNavigate } from "react-router-dom";

import { newProjects } from "../data/projects";
import { useProjectCube } from "../hooks/useProjectCube";
import ProjectCubeShowcase from "../components/projects/ProjectCubeShowcase";

const Projects = () => {
  const navigate = useNavigate();
  const {
    total,
    activeIndex,
    activeProject,
    rotationY,
    cubeFaces,
    goNext,
    goPrev,
    goTo,
  } = useProjectCube(newProjects);

  const handleOpenProject = (project) => {
    if (!project?.id) return;
    navigate(`/projects/${project.id}`);
  };

  if (total === 0) return null;

  return (
    <div className="mx-auto w-full max-w-6xl px-2 sm:px-4 lg:px-6">
      <div className="mb-7 text-center sm:mb-10">
        <span className="inline-block rounded-full border border-amber-400/30 bg-zinc-900 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-amber-400">
          Selected Work
        </span>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Interactive <span className="text-amber-400">3D Cube</span> Projects
        </h2>

        <p className="mx-auto mt-2.5 max-w-2xl text-xs leading-6 text-gray-400 sm:mt-3 sm:text-base">
          Rotate through projects with controls, arrow keys, swipe, or drag, and
          select the active face to read the full case study.
        </p>
      </div>

      <ProjectCubeShowcase
        projects={newProjects}
        activeIndex={activeIndex}
        activeProject={activeProject}
        rotationY={rotationY}
        cubeFaces={cubeFaces}
        onOpen={handleOpenProject}
        onGoTo={goTo}
        onNext={goNext}
        onPrev={goPrev}
      />
    </div>
  );
};

export default Projects;
