import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Github,
  Globe,
  Layers3,
  Lightbulb,
  Maximize2,
  Target,
  Users,
  X,
} from "lucide-react";

import { newProjects } from "../data/projects";

const normalizeGithubUrl = (value) => {
  if (!value || typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const handle = trimmed
    .replace(/^@+/, "")
    .replace(/^github\.com\//i, "")
    .trim();
  if (!handle) return null;

  return `https://github.com/${handle}`;
};

const formatContributorLabel = (contributor) => {
  if (typeof contributor === "string") {
    const cleaned = contributor.trim();
    if (/^https?:\/\//i.test(cleaned)) {
      const slug = cleaned.replace(/\/+$/, "").split("/").pop();
      return slug ? `@${slug}` : cleaned;
    }
    return cleaned.startsWith("@") ? cleaned : `@${cleaned}`;
  }

  if (contributor && typeof contributor === "object") {
    if (contributor.name) return contributor.name;
    const rawHandle =
      contributor.username || contributor.github || contributor.url;
    if (rawHandle) {
      return formatContributorLabel(rawHandle);
    }
  }

  return "Contributor";
};

const resolveContributorGithub = (contributor) => {
  if (typeof contributor === "string") {
    return normalizeGithubUrl(contributor);
  }

  if (contributor && typeof contributor === "object") {
    return (
      normalizeGithubUrl(contributor.github) ||
      normalizeGithubUrl(contributor.url) ||
      normalizeGithubUrl(contributor.username)
    );
  }

  return null;
};

const Section = ({ title, icon: Icon, className = "", children }) => (
  <section
    className={`flex flex-col rounded-2xl border border-white/10 bg-zinc-900/60 p-5 backdrop-blur-sm sm:p-6 ${className}`}
  >
    <div className="mb-4 flex items-center gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-400">
        <Icon size={18} />
      </div>
      <h2 className="text-lg font-bold text-white sm:text-xl">{title}</h2>
    </div>

    <div className="min-w-0">{children}</div>
  </section>
);

const DetailList = ({ items, icon: Icon = CheckCircle2, columns = 1 }) => {
  if (!Array.isArray(items) || items.length === 0) return null;

  const useTwoColumns = columns === 2 && items.length > 1;

  return (
    <ul
      className={`grid grid-cols-1 gap-3 ${
        useTwoColumns ? "md:grid-cols-2" : ""
      }`}
    >
      {items.map((item, index) => {
        const primaryText =
          typeof item === "string"
            ? item
            : item?.title || item?.description || item?.name || "";

        const secondaryText =
          typeof item === "object" && item !== null
            ? item.description || item.details || ""
            : "";

        return (
          <li
            key={index}
            className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-zinc-950/70 p-3.5 text-zinc-200"
          >
            <Icon size={16} className="mt-1 shrink-0 text-amber-400" />
            <div className="min-w-0">
              <p className="text-sm leading-6 text-zinc-100">{primaryText}</p>
              {secondaryText && secondaryText !== primaryText && (
                <p className="mt-1 text-xs leading-5 text-zinc-400">
                  {secondaryText}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
};

const ProjectDetails = () => {
  const { projectId } = useParams();

  const projectIndex = newProjects.findIndex((item) => item.id === projectId);
  const project = projectIndex >= 0 ? newProjects[projectIndex] : null;

  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const mediaList = useMemo(() => {
    if (!project) return [];
    const list = [];
    const cover = project.images?.cover;
    const gallery = Array.isArray(project.images?.gallery)
      ? project.images.gallery
      : [];

    if (cover?.src) {
      list.push({
        src: cover.src,
        alt: cover.alt || project.title,
        caption: cover.caption || "",
      });
    }

    gallery.forEach((img, idx) => {
      if (img?.src) {
        list.push({
          src: img.src,
          alt: img.alt || `${project.title} screenshot ${idx + 1}`,
          caption: img.caption || "",
        });
      }
    });

    return list;
  }, [project]);

  useEffect(() => {
    setActiveMediaIdx(0);
    setIsLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [projectId]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsLightboxOpen(false);
      } else if (event.key === "ArrowRight" && mediaList.length > 1) {
        setActiveMediaIdx((prev) => (prev + 1) % mediaList.length);
      } else if (event.key === "ArrowLeft" && mediaList.length > 1) {
        setActiveMediaIdx(
          (prev) => (prev - 1 + mediaList.length) % mediaList.length
        );
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, mediaList.length]);

  if (!project) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-center text-white">
        <Layers3 size={48} className="mb-5 text-amber-400" />

        <h1 className="text-3xl font-bold text-white">Project Not Found</h1>

        <p className="mt-3 max-w-md text-sm text-zinc-400 sm:text-base">
          The project you&apos;re looking for doesn&apos;t exist or may have
          been moved.
        </p>

        <Link
          to="/#projects"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>
      </main>
    );
  }

  const total = newProjects.length;
  const prevProject =
    total > 1 ? newProjects[(projectIndex - 1 + total) % total] : null;
  const nextProject =
    total > 1 ? newProjects[(projectIndex + 1) % total] : null;

  const links = project.links || {};
  const caseStudy = project.caseStudy || {};
  const collaboration = project.collaboration || {};
  const contributors = Array.isArray(collaboration.contributors)
    ? collaboration.contributors
    : [];

  const safeMediaIdx =
    mediaList.length > 0 ? Math.min(activeMediaIdx, mediaList.length - 1) : 0;
  const currentLarge = mediaList[safeMediaIdx] || null;

  const externalLinks = [
    { label: "GitHub", url: links.github, icon: Github },
    { label: "Frontend Repository", url: links.frontend, icon: Github },
    { label: "Backend Repository", url: links.backend, icon: Github },
    { label: "Live Website", url: links.demo, icon: Globe },
    { label: "Open Telegram", url: links.telegram, icon: ExternalLink },
  ].filter((link) => Boolean(link.url));

  const hasCollaborationMeta = Boolean(
    collaboration.type ||
      collaboration.role ||
      collaboration.teamSize ||
      contributors.length > 0
  );

  const learningsSpanFull = !hasCollaborationMeta;

  return (
    <main className="relative min-h-screen overflow-x-clip bg-zinc-950 text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-sky-500/10 blur-[130px]" />
        <div className="absolute -right-40 top-96 h-96 w-96 rounded-full bg-amber-500/10 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6 lg:px-8 lg:pt-28">
        <Link
          to="/#projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-amber-400"
        >
          <ArrowLeft size={17} />
          Back to Projects
        </Link>

        {/* Project Header & External Links */}
        <header className="mb-8">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-400">
              Project {String(projectIndex + 1).padStart(2, "0")}
            </span>

            {project.category && (
              <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-200">
                {project.category}
              </span>
            )}

            {project.status && (
              <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 text-xs font-medium capitalize text-sky-300">
                {String(project.status).replaceAll("-", " ")}
              </span>
            )}

            {project.year && (
              <span className="text-xs font-medium text-zinc-400">
                {project.year}
              </span>
            )}
          </div>

          <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-300/90 sm:text-lg">
            {project.description || project.shortDescription}
          </p>

          {externalLinks.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {externalLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-all hover:border-amber-400/50 hover:bg-amber-400/10 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <Icon size={16} className="text-amber-400" />
                    <span>{link.label}</span>
                    <ArrowUpRight size={15} />
                  </a>
                );
              })}
            </div>
          )}
        </header>

        {/* Hero Image Stage with Fixed-Order Thumbnails & Lightbox Trigger */}
        {currentLarge && (
          <figure className="mb-10 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/75 shadow-2xl shadow-black/45 sm:rounded-3xl">
            <div className="group relative aspect-[16/9] max-h-[540px] w-full overflow-hidden bg-zinc-950">
              <img
                src={currentLarge.src}
                alt={currentLarge.alt || project.title}
                onClick={() => setIsLightboxOpen(true)}
                className="h-full w-full cursor-zoom-in object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                aria-label="Open full-screen image preview"
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-zinc-950/80 text-zinc-200 backdrop-blur-sm transition hover:border-amber-400/50 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:right-4 sm:top-4"
              >
                <Maximize2 size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 bg-zinc-950/90 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="min-w-0 truncate text-xs text-zinc-300 sm:text-sm">
                {currentLarge.caption || currentLarge.alt || project.title}
              </p>

              {mediaList.length > 1 && (
                <div
                  role="group"
                  aria-label="Project image thumbnails"
                  className="flex shrink-0 flex-wrap items-center gap-2"
                >
                  {mediaList.map((item, idx) => {
                    const isSelected = idx === safeMediaIdx;
                    return (
                      <button
                        key={`${item.src}-${idx}`}
                        type="button"
                        onClick={() => setActiveMediaIdx(idx)}
                        aria-label={`Show image ${idx + 1}: ${item.alt || project.title}`}
                        aria-pressed={isSelected}
                        className={`h-10 w-14 overflow-hidden rounded-lg border transition-all sm:h-11 sm:w-16 ${
                          isSelected
                            ? "border-amber-400 ring-2 ring-amber-400/40"
                            : "border-white/15 opacity-70 hover:border-amber-400/50 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.alt || `${project.title} preview ${idx + 1}`}
                          className="h-full w-full object-cover object-top"
                          loading="lazy"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </figure>
        )}

        {/* Side-by-Side Overview & Tech Stack Row */}
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {(caseStudy.problem || caseStudy.solution) && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {caseStudy.problem && (
                <Section title="The Problem" icon={Target}>
                  <p className="text-sm leading-7 text-zinc-300">
                    {caseStudy.problem}
                  </p>
                </Section>
              )}

              {caseStudy.solution && (
                <Section title="The Solution" icon={Lightbulb}>
                  <p className="text-sm leading-7 text-zinc-300">
                    {caseStudy.solution}
                  </p>
                </Section>
              )}
            </div>
          )}

          {project.techStack?.length > 0 && (
            <div
              className={
                caseStudy.problem || caseStudy.solution
                  ? "lg:col-span-4"
                  : "lg:col-span-12"
              }
            >
              <Section title="Technology Stack" icon={Code2}>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-white/10 bg-zinc-950/80 px-3 py-1.5 text-xs font-medium text-zinc-200"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </Section>
            </div>
          )}
        </div>

        {/* Case Study Sections Grid (single inner column in half-width cards) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {caseStudy.architecture?.length > 0 && (
            <Section title="System Architecture" icon={Layers3}>
              <DetailList items={caseStudy.architecture} icon={Layers3} />
            </Section>
          )}

          {caseStudy.features?.length > 0 && (
            <Section title="Key Features" icon={CheckCircle2}>
              <DetailList items={caseStudy.features} icon={CheckCircle2} />
            </Section>
          )}

          {caseStudy.challenges?.length > 0 && (
            <Section title="Challenges" icon={Target}>
              <DetailList items={caseStudy.challenges} icon={Target} />
            </Section>
          )}

          {caseStudy.contributions?.length > 0 && (
            <Section title="My Contributions" icon={Code2}>
              <DetailList items={caseStudy.contributions} icon={Code2} />
            </Section>
          )}

          {caseStudy.learnings?.length > 0 && (
            <Section
              title="What I Learned"
              icon={BookOpen}
              className={learningsSpanFull ? "md:col-span-2" : ""}
            >
              <DetailList
                items={caseStudy.learnings}
                icon={BookOpen}
                columns={learningsSpanFull ? 2 : 1}
              />
            </Section>
          )}

          {hasCollaborationMeta && (
            <Section title="Collaboration" icon={Users}>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {collaboration.type && (
                  <div className="rounded-xl border border-white/[0.07] bg-zinc-950/70 p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      Project Type
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-100">
                      {collaboration.type}
                    </p>
                  </div>
                )}

                {collaboration.role && (
                  <div className="rounded-xl border border-white/[0.07] bg-zinc-950/70 p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      My Role
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-100">
                      {collaboration.role}
                    </p>
                  </div>
                )}

                {collaboration.teamSize && (
                  <div className="rounded-xl border border-white/[0.07] bg-zinc-950/70 p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      Team Size
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-100">
                      {collaboration.teamSize}
                    </p>
                  </div>
                )}
              </div>

              {contributors.length > 0 && (
                <div className="mt-5 border-t border-white/10 pt-4">
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Contributors on GitHub
                  </h3>

                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {contributors.map((contributor, idx) => {
                      const githubUrl = resolveContributorGithub(contributor);
                      const label = formatContributorLabel(contributor);

                      return (
                        <li key={idx}>
                          {githubUrl ? (
                            <a
                              href={githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between rounded-xl border border-white/10 bg-zinc-950/75 px-3.5 py-2.5 text-sm font-medium text-zinc-200 transition-all hover:border-amber-400/45 hover:bg-amber-400/10 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                            >
                              <span className="inline-flex items-center gap-2 truncate">
                                <Github size={15} className="text-amber-400" />
                                <span className="truncate">{label}</span>
                              </span>
                              <ArrowUpRight size={14} className="shrink-0" />
                            </a>
                          ) : (
                            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-950/75 px-3.5 py-2.5 text-sm font-medium text-zinc-300">
                              <Github size={15} className="text-zinc-500" />
                              <span className="truncate">{label}</span>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </Section>
          )}
        </div>

        {/* Bottom Prev / Next & Back to Projects Navigation */}
        <nav
          aria-label="Project navigation"
          className="mt-12 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/65 p-5 transition-all hover:border-amber-400/45 hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400 group-hover:text-amber-400">
                <ArrowLeft size={14} />
                Previous Project
              </span>
              <span className="mt-2 text-base font-bold text-white group-hover:text-amber-300">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              to={`/projects/${nextProject.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/65 p-5 text-left transition-all hover:border-amber-400/45 hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400 group-hover:text-amber-400 sm:justify-end">
                Next Project
                <ArrowRight size={14} />
              </span>
              <span className="mt-2 text-base font-bold text-white group-hover:text-amber-300">
                {nextProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>

        <div className="mt-8 text-center">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-amber-400/45 hover:text-amber-400"
          >
            <Layers3 size={16} className="text-amber-400" />
            Explore More Projects
          </Link>
        </div>
      </div>

      {/* Full-Screen Screenshot Lightbox */}
      {isLightboxOpen && currentLarge && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentLarge.alt || project.title}
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Close image preview"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-zinc-900 text-zinc-200 transition hover:border-amber-400/50 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <X size={20} />
          </button>

          {mediaList.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveMediaIdx(
                    (prev) => (prev - 1 + mediaList.length) % mediaList.length
                  );
                }}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-white/15 bg-zinc-900/90 text-zinc-200 transition hover:border-amber-400/50 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:left-6"
              >
                <ChevronLeft size={22} />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveMediaIdx((prev) => (prev + 1) % mediaList.length);
                }}
                aria-label="Next image"
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-white/15 bg-zinc-900/90 text-zinc-200 transition hover:border-amber-400/50 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:right-6"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90vh] max-w-6xl flex-col items-center gap-3"
          >
            <img
              src={currentLarge.src}
              alt={currentLarge.alt || project.title}
              className="max-h-[82vh] w-auto rounded-2xl border border-white/10 object-contain shadow-2xl"
            />
            <p className="text-center text-xs text-zinc-300 sm:text-sm">
              {currentLarge.caption || currentLarge.alt || project.title}
            </p>
          </div>
        </div>
      )}
    </main>
  );
};

export default ProjectDetails;
