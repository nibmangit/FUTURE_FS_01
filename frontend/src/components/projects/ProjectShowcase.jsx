import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Globe,
  Layers3,
} from "lucide-react";

const ProjectFaceCard = ({
  project,
  index,
  isActive,
  onOpen,
  onSelectFace,
}) => {
  const cover = project.images?.cover;
  const links = project.links || {};
  const techStack = Array.isArray(project.techStack) ? project.techStack : [];
  const projectNumber = String(index + 1).padStart(2, "0");

  const externalLinks = [
    { label: "GitHub", url: links.github, icon: Github },
    { label: "Frontend Repo", url: links.frontend, icon: Github },
    { label: "Backend Repo", url: links.backend, icon: Github },
    { label: "Live Site", url: links.demo, icon: Globe },
    { label: "Telegram", url: links.telegram, icon: ExternalLink },
  ].filter((item) => Boolean(item.url));

  const handleCardClick = () => {
    if (isActive) {
      onOpen?.(project);
    } else {
      onSelectFace?.(index);
    }
  };

  const handleCardKeyDown = (event) => {
    if (!isActive) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen?.(project);
    }
  };

  const handleExternalLinkClick = (event) => {
    event.stopPropagation();
  };

  return (
    <article
      role={isActive ? "button" : undefined}
      tabIndex={isActive ? 0 : -1}
      aria-hidden={!isActive}
      aria-label={
        isActive ? `Explore project details for ${project.title}` : undefined
      }
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      className={`group grid h-full w-full grid-cols-1 overflow-hidden rounded-2xl border bg-zinc-950 transition-[border-color,box-shadow] duration-300 sm:rounded-3xl lg:grid-cols-12 ${
        isActive
          ? "cursor-pointer border-amber-400/40 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.9),0_0_24px_-10px_rgba(251,191,36,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          : "pointer-events-none cursor-default border-white/10"
      }`}
    >
      {/* Fixed-height image frame independent of source image dimensions */}
      <div className="relative h-28 w-full shrink-0 overflow-hidden bg-zinc-900 sm:h-44 lg:col-span-6 lg:h-[410px]">
        {cover?.src ? (
          <img
            src={cover.src}
            alt={cover.alt || project.title}
            draggable={false}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-950">
            <Layers3 size={40} className="text-amber-400/45" />
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/15 to-transparent" />

        <div className="pointer-events-none absolute left-3 top-2.5 rounded-full border border-amber-400/30 bg-black/75 px-2.5 py-0.5 text-[10px] font-semibold tracking-widest text-amber-400 sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-xs">
          PROJECT {projectNumber}
        </div>

        {cover?.caption && (
          <p className="pointer-events-none absolute bottom-3 left-4 right-4 hidden line-clamp-1 text-xs text-zinc-200/85 lg:block">
            {cover.caption}
          </p>
        )}
      </div>

      {/* Project Information */}
      <div className="flex flex-col justify-between bg-zinc-950 p-3.5 sm:p-5 lg:col-span-6 lg:p-8">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-1.5 sm:mb-3 sm:gap-2">
            {project.category && (
              <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-400 sm:px-3 sm:py-1 sm:text-xs">
                {project.category}
              </span>
            )}

            {project.status && (
              <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-2 py-0.5 text-[10px] capitalize text-sky-300 sm:text-xs">
                {String(project.status).replaceAll("-", " ")}
              </span>
            )}

            {project.year && (
              <span className="text-[11px] font-medium text-zinc-400 sm:text-xs">
                {project.year}
              </span>
            )}
          </div>

          <h3 className="mb-1.5 text-lg font-bold leading-snug text-white transition-colors duration-200 group-hover:text-amber-400 sm:mb-2.5 sm:text-2xl lg:text-3xl">
            {project.title}
          </h3>

          <p className="mb-3 line-clamp-2 text-[11px] leading-5 text-zinc-300/90 sm:mb-4 sm:line-clamp-3 sm:text-sm sm:leading-6 lg:line-clamp-4">
            {project.shortDescription || project.description}
          </p>

          {techStack.length > 0 && (
            <div className="mb-3 sm:mb-5">
              <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-zinc-400 sm:mb-2 sm:text-xs">
                Tech Stack
              </p>

              <div className="flex flex-wrap gap-1 sm:gap-1.5">
                {techStack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-zinc-900 px-2 py-0.5 text-[10px] font-medium text-zinc-200 sm:rounded-lg sm:px-2.5 sm:py-1 sm:text-xs"
                  >
                    {tech}
                  </span>
                ))}

                {techStack.length > 5 && (
                  <span className="rounded-md border border-amber-400/20 bg-amber-400/5 px-2 py-0.5 text-[10px] font-medium text-amber-300/90 sm:rounded-lg sm:px-2.5 sm:py-1 sm:text-xs">
                    +{techStack.length - 5} more
                  </span>
                )}
              </div>
            </div>
          )}

          {externalLinks.length > 0 && (
            <div
              className="mb-3 flex flex-wrap gap-1.5 sm:mb-4 sm:gap-2"
              onClick={handleExternalLinkClick}
            >
              {externalLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isActive ? 0 : -1}
                    aria-label={`${link.label} for ${project.title}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition-all duration-200 hover:border-amber-400/45 hover:bg-amber-400/10 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:rounded-xl sm:px-3 sm:py-1.5 sm:text-xs"
                  >
                    <Icon size={12} className="text-amber-400/90" />
                    <span>{link.label}</span>
                    <ArrowUpRight size={11} />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-xs font-semibold text-amber-400 sm:pt-3.5 sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            Explore project details
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </span>
        </div>
      </div>
    </article>
  );
};

const ProjectShowcase = ({
  projects = [],
  activeIndex = 0,
  rotationY = 0,
  stepAngle = 0,
  onOpen,
  onGoTo,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef(null);
  const [stageWidth, setStageWidth] = useState(960);

  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;

    const updateWidth = () => {
      const rect = element.getBoundingClientRect();
      if (rect.width > 0) {
        setStageWidth(rect.width);
      }
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const total = projects.length;
  if (total === 0) return null;

  const activeProject = projects[activeIndex] || projects[0];

  if (shouldReduceMotion || total === 1) {
    return (
      <div className="mx-auto w-full max-w-5xl">
        <ProjectFaceCard
          project={activeProject}
          index={activeIndex}
          isActive
          onOpen={onOpen}
        />
      </div>
    );
  }

  const isCompact = stageWidth < 640;
  const faceWidth = isCompact
    ? Math.round(stageWidth * 0.92)
    : Math.min(Math.round(stageWidth * 0.72), 820);

  const halfAngleRad = Math.PI / total;
  const radius = Math.max(
    Math.round(faceWidth / (2 * Math.tan(halfAngleRad))),
    320
  );
  const perspectivePx = Math.max(Math.round(radius * 2.1), 1600);

  return (
    <div ref={stageRef} className="relative mx-auto w-full max-w-6xl select-none">
      {/* Ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-1/2 -z-10 h-64 -translate-y-1/2 rounded-full bg-gradient-to-r from-amber-500/10 via-sky-500/10 to-amber-500/10 blur-3xl"
      />

      {/* 3D Perspective Stage */}
      <div
        className="relative mx-auto flex w-full items-center justify-center py-2 sm:py-4"
        style={{ perspective: `${perspectivePx}px` }}
      >
        {/* Fixed-height anchor so card size never depends on image resolution */}
        <div
          aria-hidden="true"
          className="invisible pointer-events-none"
          style={{ width: `${faceWidth}px` }}
        >
          <ProjectFaceCard
            project={activeProject}
            index={activeIndex}
            isActive={false}
          />
        </div>

        {/* Continuous 3D Rotating Drum */}
        <motion.div
          animate={{
            z: -radius,
            rotateY: rotationY,
          }}
          transition={{
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            position: "absolute",
            width: `${faceWidth}px`,
            height: "100%",
            transformStyle: "preserve-3d",
          }}
        >
          {projects.map((item, idx) => {
            const isActive = idx === activeIndex;
            const faceAngle = idx * stepAngle;

            const forwardDist = (idx - activeIndex + total) % total;
            const backwardDist = (activeIndex - idx + total) % total;
            const circularDistance = Math.min(forwardDist, backwardDist);

            if (circularDistance > 1) return null;

            return (
              <motion.div
                key={item.id ?? idx}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0.15,
                }}
                transition={{
                  duration: 0.3,
                  ease: "easeInOut",
                }}
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: isActive ? 20 : 10,
                  transform: `rotateY(${faceAngle}deg) translateZ(${radius}px)`,
                  backfaceVisibility: "hidden",
                  transformStyle: "preserve-3d",
                }}
              >
                <ProjectFaceCard
                  project={item}
                  index={idx}
                  isActive={isActive}
                  onOpen={onOpen}
                  onSelectFace={onGoTo}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectShowcase;
