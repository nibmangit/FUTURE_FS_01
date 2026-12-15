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
  isFront = false,
  onOpen,
  onSelectFace,
}) => {
  if (!project) return null;

  const cover = project.images?.cover;
  const links = project.links || {};
  const techStack = Array.isArray(project.techStack) ? project.techStack : [];
  const projectNumber = String(index + 1).padStart(2, "0");

  const externalLinks = [
    { label: "GitHub", url: links.github, icon: Github },
    { label: "Frontend", url: links.frontend, icon: Github },
    { label: "Backend", url: links.backend, icon: Github },
    { label: "Live Site", url: links.demo, icon: Globe },
    { label: "Telegram", url: links.telegram, icon: ExternalLink },
  ].filter((item) => Boolean(item.url));

  const handleActivate = () => {
    if (isFront) {
      onOpen?.(project);
    } else {
      onSelectFace?.(index);
    }
  };

  const handleKeyDown = (event) => {
    if (!isFront) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen?.(project);
    }
  };

  return (
    <article
      role={isFront ? "button" : undefined}
      tabIndex={isFront ? 0 : -1}
      aria-hidden={!isFront}
      aria-label={isFront ? `Open details for ${project.title}` : undefined}
      onClick={handleActivate}
      onKeyDown={handleKeyDown}
      className={`group grid h-full w-full grid-cols-1 overflow-hidden rounded-2xl border bg-zinc-950 transition-[border-color,box-shadow] duration-300 sm:rounded-3xl lg:grid-cols-12 ${
        isFront
          ? "cursor-pointer border-amber-400/45 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.9),0_0_26px_-8px_rgba(251,191,36,0.28)] hover:border-amber-400/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          : "cursor-pointer border-white/10 shadow-[0_18px_45px_-12px_rgba(0,0,0,0.85)] hover:border-amber-400/35"
      }`}
    >
      {/* Larger image frame on desktop (7 of 12 cols) with fixed mobile/tablet heights */}
      <div className="relative h-32 w-full shrink-0 overflow-hidden bg-zinc-900 sm:h-44 lg:col-span-7 lg:h-full">
        {cover?.src ? (
          <img
            src={cover.src}
            alt={cover.alt || project.title}
            draggable={false}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-zinc-900">
            <Layers3 size={42} className="text-amber-400/50" />
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/15 to-transparent" />

        <span className="pointer-events-none absolute left-3 top-2.5 rounded-full border border-amber-400/35 bg-zinc-900/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-widest text-amber-400 sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-xs">
          PROJECT {projectNumber}
        </span>

        {cover?.caption && (
          <p className="pointer-events-none absolute bottom-3 left-4 right-4 hidden line-clamp-1 text-xs text-zinc-200/85 lg:block">
            {cover.caption}
          </p>
        )}
      </div>

      {/* Project details (5 of 12 cols on desktop) */}
      <div className="flex min-h-0 flex-1 flex-col justify-between bg-zinc-950 p-3.5 sm:p-5 lg:col-span-5 lg:p-7">
        <div className="min-h-0">
          <div className="mb-1.5 flex flex-wrap items-center gap-1.5 sm:mb-2.5 sm:gap-2">
            {project.category && (
              <span className="rounded-full border border-amber-400/35 bg-zinc-900 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-400 sm:text-xs">
                {project.category}
              </span>
            )}

            {project.status && (
              <span className="rounded-full border border-sky-400/30 bg-zinc-900 px-2.5 py-0.5 text-[10px] font-medium capitalize text-sky-300 sm:text-xs">
                {String(project.status).replaceAll("-", " ")}
              </span>
            )}

            {project.year && (
              <span className="text-[11px] font-medium text-zinc-400 sm:text-xs">
                {project.year}
              </span>
            )}
          </div>

          <h3 className="mb-1 line-clamp-1 text-base font-bold leading-snug text-white transition-colors duration-200 group-hover:text-amber-400 sm:mb-2 sm:text-2xl lg:text-[26px]">
            {project.title}
          </h3>

          <p className="mb-2.5 line-clamp-2 text-xs leading-5 text-zinc-300 sm:mb-4 sm:line-clamp-3 sm:text-sm sm:leading-6">
            {project.shortDescription || project.description}
          </p>

          {techStack.length > 0 && (
            <div className="mb-2.5 sm:mb-4">
              <div className="flex flex-wrap gap-1 sm:gap-1.5">
                {techStack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-zinc-900 px-2 py-0.5 text-[10px] font-medium text-zinc-300 sm:px-2.5 sm:py-1 sm:text-xs"
                  >
                    {tech}
                  </span>
                ))}

                {techStack.length > 5 && (
                  <span className="rounded-lg border border-amber-400/25 bg-zinc-900 px-2 py-0.5 text-[10px] font-medium text-amber-400 sm:px-2.5 sm:py-1 sm:text-xs">
                    +{techStack.length - 5}
                  </span>
                )}
              </div>
            </div>
          )}

          {externalLinks.length > 0 && (
            <div
              className="mb-2 flex flex-wrap gap-1.5 sm:mb-3 sm:gap-2"
              onClick={(event) => event.stopPropagation()}
            >
              {externalLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isFront ? 0 : -1}
                    aria-label={`${link.label} for ${project.title}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:text-xs"
                  >
                    <Icon size={12} className="text-amber-400" />
                    <span>{link.label}</span>
                    <ArrowUpRight size={11} />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2.5 text-xs font-semibold text-amber-400 sm:pt-3.5 sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            Explore project details
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </div>
    </article>
  );
};

export default ProjectFaceCard;
