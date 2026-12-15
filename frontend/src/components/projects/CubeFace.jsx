
import { ArrowUpRight, Github } from "lucide-react";

const CubeFace = ({ project, position, depth, onExplore }) => {
  if (!project) return null;

  const {
    title,
    classification,
    category,
    status,
    shortDescription,
    techStack,
    images,
    links,
  } = project;

  return (
    <article
      className="absolute inset-0 overflow-hidden rounded-2xl border border-gray-700/60 bg-gray-900"
      style={{
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transform: `rotateY(${position * 90}deg) translateZ(${depth})`,
      }}
    >
      {/* Project cover */}
      <div className="absolute inset-0">
        {images?.cover?.src && (
          <img
            src={images.cover.src}
            alt={images.cover.alt || title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/85 to-gray-950/10" />
      </div>

      {/* Project information */}
      <div className="relative flex h-full flex-col justify-end p-6 sm:p-10">
        <div className="mb-4 flex flex-wrap gap-2">
          {classification && (
            <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs text-amber-400">
              {classification}
            </span>
          )}

          {status && (
            <span className="rounded-full border border-gray-600 bg-gray-900/70 px-3 py-1 text-xs text-gray-300">
              {status}
            </span>
          )}
        </div>

        <p className="mb-2 text-xs uppercase tracking-[0.25em] text-gray-400">
          {category}
        </p>

        <h3 className="max-w-2xl text-3xl font-bold text-white sm:text-5xl">
          {title}
        </h3>

        <p className="mt-4 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
          {shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {techStack?.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-gray-600/70 bg-gray-800/70 px-3 py-1 text-xs text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-5">
          <button
            onClick={() => onExplore?.(project)}
            className="inline-flex items-center gap-2 font-semibold text-amber-400 transition hover:text-amber-300"
          >
            Explore Project
            <ArrowUpRight size={18} />
          </button>

          {links?.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gray-300 transition hover:text-white"
            >
              <Github size={17} />
              Source Code
            </a>
          )}

          {links?.demo && (
            <a
              href={links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gray-300 transition hover:text-white"
            >
              Live Demo
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default CubeFace;
