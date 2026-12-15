
import { useMemo } from "react";
import { PROJECT_CUBE_CONFIG } from "../../config/projectCube.config";
import useCubeNavigation from "./useCubeNavigation";
import CubeFace from "./CubeFace";
import ProjectControls from "./ProjectControls";

const modulo = (value, divisor) =>
  ((value % divisor) + divisor) % divisor;

const ProjectCube = ({ projects, onExplore }) => {
  const config = PROJECT_CUBE_CONFIG;

  const {
    activeIndex,
    rotationAngle,
    direction,
    isAnimating,
    next,
    previous,
  } = useCubeNavigation(projects.length);

  const faces = useMemo(() => {
    const frontFace = modulo(
      Math.round(rotationAngle / config.geometry.rotationStep),
      config.geometry.faceCount
    );

    return Array.from(
      { length: config.geometry.faceCount },
      (_, position) => {
        const offset = modulo(
          (position - frontFace) * direction,
          config.geometry.faceCount
        );

        const projectIndex = activeIndex + direction * offset;

        return {
          position,
          project:
            projectIndex >= 0 && projectIndex < projects.length
              ? projects[projectIndex]
              : null,
        };
      }
    );
  }, [
    activeIndex,
    rotationAngle,
    direction,
    projects,
    config.geometry,
  ]);

  if (!projects.length) return null;

  return (
    <div className="mx-auto w-full max-w-5xl">

      {/* 3D cube stage */}
      <div
        className="relative mx-auto aspect-square w-full max-w-[720px]"
        style={{
          perspective: `${config.geometry.perspective}px`,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateY(${-rotationAngle}deg)`,
            transition: isAnimating
              ? `transform ${config.animation.duration}ms ${config.animation.easing}`
              : "none",
          }}
        >
          {faces.map(({ position, project }) => (
            project && (
              <CubeFace
                key={`${position}-${project.id}`}
                project={project}
                position={position}
                depth="clamp(140px, 35vw, 360px)"
                onExplore={onExplore}
              />
            )
          ))}
        </div>
      </div>

      {/* Navigation */}
      <ProjectControls
        activeIndex={activeIndex}
        projectCount={projects.length}
        onNext={next}
        onPrevious={previous}
      />

    </div>
  );
};

export default ProjectCube;
