
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Globe,
  Layers3,
} from "lucide-react";

const ProjectShowcase = ({ project, index, direction, onOpen }) => {
  const shouldReduceMotion = useReducedMotion();

  if (!project) return null;

  const cover = project.images?.cover;
  const links = project.links || {};
  const techStack = project.techStack || [];

  const projectNumber = String(index + 1).padStart(2, "0");

  const externalLinks = [
    {
      label: "GitHub",
      url: links.github,
      icon: Github,
    },
    {
      label: "Frontend Repo",
      url: links.frontend,
      icon: Github,
    },
    {
      label: "Backend Repo",
      url: links.backend,
      icon: Github,
    },
    {
      label: "Live Site",
      url: links.demo,
      icon: Globe,
    },
    {
      label: "Open Telegram",
      url: links.telegram,
      icon: ExternalLink,
    },
  ].filter((link) => Boolean(link.url));

  const handleOpen = () => {
    onOpen?.(project);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleOpen();
    }
  };

  const stopNavigation = (event) => {
    event.stopPropagation();
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.article
        key={project.id}
        role="link"
        tabIndex={0}
        aria-label={`View details for ${project.title}`}
        onClick={handleOpen}
        onKeyDown={handleKeyDown}
        initial={
          shouldReduceMotion
            ? { opacity: 0 }
            : {
                opacity: 0,
                x: direction > 0 ? 55 : -55,
              }
        }
        animate={{ opacity: 1, x: 0 }}
        exit={
          shouldReduceMotion
            ? { opacity: 0 }
            : {
                opacity: 0,
                x: direction > 0 ? -55 : 55,
              }
        }
        transition={{
          duration: shouldReduceMotion ? 0.15 : 0.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group mx-auto grid w-full max-w-6xl cursor-pointer grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-gray-900/60 shadow-2xl shadow-black/20 backdrop-blur-md transition-colors duration-300 hover:border-amber-400/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 lg:grid-cols-2"
      >
        {/* Project image */}
        <div
          className={`relative order-1 min-h-[240px] overflow-hidden bg-gray-950 sm:min-h-[320px] lg:min-h-[440px] ${
            index % 2 === 0 ? "lg:order-1" : "lg:order-2"
          }`}
        >
          {cover?.src ? (
            <img
              src={cover.src}
              alt={cover.alt || project.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-950">
              <Layers3 size={64} className="text-amber-400/40" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-gray-950/10" />

          <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs font-semibold tracking-widest text-white backdrop-blur-md">
            PROJECT {projectNumber}
          </div>

          {cover?.caption && (
            <p className="absolute bottom-5 left-5 right-5 text-sm text-white/80">
              {cover.caption}
            </p>
          )}
        </div>

        {/* Project information */}
        <div
          className={`order-2 flex flex-col justify-center p-6 sm:p-8 lg:p-10 ${
            index % 2 === 0 ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-400">
              {project.category}
            </span>

            {project.status && (
              <span className="text-xs capitalize text-gray-400">
                {project.status.replaceAll("-", " ")}
              </span>
            )}

            {project.year && (
              <span className="text-xs text-gray-500">
                {project.year}
              </span>
            )}
          </div>

          <h3 className="mb-4 text-2xl font-bold leading-tight text-white transition-colors duration-300 group-hover:text-amber-400 sm:text-3xl lg:text-4xl">
            {project.title}
          </h3>

          <p className="mb-7 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            {project.shortDescription || project.description}
          </p>

          {/* Technology stack */}
          {techStack.length > 0 && (
            <div className="mb-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
                Built with
              </p>

              <div className="flex flex-wrap gap-2">
                {techStack.slice(0, 6).map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                  >
                    {technology}
                  </span>
                ))}

                {techStack.length > 6 && (
                  <span className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-gray-500">
                    +{techStack.length - 6} more
                  </span>
                )}
              </div>
            </div>
          )}

          {/* External project links */}
          {externalLinks.length > 0 && (
            <div
              className="mb-7 flex flex-wrap gap-3"
              onClick={stopNavigation}
              onKeyDown={stopNavigation}
            >
              {externalLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.label} for ${project.title}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-gray-300 transition-all duration-300 hover:border-amber-400/40 hover:bg-amber-400/10 hover:text-amber-400"
                  >
                    <Icon size={14} />
                    {link.label}
                    <ArrowUpRight size={13} />
                  </a>
                );
              })}
            </div>
          )}

          {/* Details navigation hint */}
          <div className="mt-auto flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-semibold text-amber-400">
            Explore project details
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </div>
        </div>
      </motion.article>
    </AnimatePresence>
  );
};

export default ProjectShowcase;
