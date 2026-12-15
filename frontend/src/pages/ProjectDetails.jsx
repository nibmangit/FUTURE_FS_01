
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Globe,
  ExternalLink,
  Layers3,
  CheckCircle2,
  Lightbulb,
  Code2,
  Users,
  Target,
  BookOpen,
} from "lucide-react";

import { newProjects } from "../data/projects";

const ProjectDetails = () => {
  const { projectId } = useParams();

  const project = newProjects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gray-950 px-6 text-center">
        <Layers3 size={48} className="mb-5 text-amber-400" />

        <h1 className="text-3xl font-bold text-white">
          Project Not Found
        </h1>

        <p className="mt-3 text-gray-400">
          The project you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="mt-7 rounded-lg bg-amber-400 px-5 py-3 font-semibold text-gray-950 transition hover:bg-amber-300"
        >
          Back to Portfolio
        </Link>
      </main>
    );
  }

  const links = project.links || {};
  const caseStudy = project.caseStudy || {};
  const collaboration = project.collaboration || {};
  const cover = project.images?.cover;
  const gallery = project.images?.gallery || [];

  const externalLinks = [
    { label: "GitHub", url: links.github, icon: Github },
    { label: "Frontend Repository", url: links.frontend, icon: Github },
    { label: "Backend Repository", url: links.backend, icon: Github },
    { label: "Live Website", url: links.demo, icon: Globe },
    { label: "Open Telegram", url: links.telegram, icon: ExternalLink },
  ].filter((link) => Boolean(link.url));

  const renderList = (items, icon = CheckCircle2) => {
    const Icon = icon;

    if (!Array.isArray(items) || items.length === 0) return null;

    return (
      <ul className="mt-5 space-y-4">
        {items.map((item, index) => {
          const content =
            typeof item === "string"
              ? item
              : item.title || item.description || item.name || "";

          const description =
            typeof item === "object"
              ? item.description || item.details || ""
              : "";

          return (
            <li key={index} className="flex gap-3 text-gray-300">
              <Icon
                size={18}
                className="mt-1 shrink-0 text-amber-400"
              />

              <div>
                <p className="leading-7">{content}</p>

                {description && description !== content && (
                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    {description}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    );
  };

  const Section = ({ title, icon: Icon, children }) => (
    <section className="border-t border-white/10 py-10">
      <div className="mb-6 flex items-center gap-3">
        <Icon size={21} className="text-amber-400" />
        <h2 className="text-xl font-bold text-white sm:text-2xl">
          {title}
        </h2>
      </div>

      {children}
    </section>
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-gray-950 text-white">
      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />
        <div className="absolute -right-40 top-96 h-96 w-96 rounded-full bg-amber-500/10 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8">
        {/* Back navigation */}
        <Link
          to="/#projects"
          className="mb-10 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-amber-400"
        >
          <ArrowLeft size={17} />
          Back to Projects
        </Link>

        {/* Project heading */}
        <header className="mb-10">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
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

          <h1 className="max-w-4xl text-3xl font-bold leading-tight sm:text-4xl lg:text-6xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-gray-400 sm:text-lg">
            {project.description || project.shortDescription}
          </p>

          {/* External links */}
          {externalLinks.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-3">
              {externalLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-300 transition-all hover:border-amber-400/40 hover:bg-amber-400/10 hover:text-amber-400"
                  >
                    <Icon size={16} />
                    {link.label}
                    <ArrowUpRight size={14} />
                  </a>
                );
              })}
            </div>
          )}
        </header>

        {/* Cover image */}
        {cover?.src && (
          <figure className="mb-12 overflow-hidden rounded-2xl border border-white/10 bg-gray-900">
            <img
              src={cover.src}
              alt={cover.alt || project.title}
              className="max-h-[600px] w-full object-cover"
            />

            {cover.caption && (
              <figcaption className="px-5 py-3 text-sm text-gray-500">
                {cover.caption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Technology stack */}
        {project.techStack?.length > 0 && (
          <Section title="Technology Stack" icon={Code2}>
            <div className="flex flex-wrap gap-3">
              {project.techStack.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-white/10 bg-gray-900 px-4 py-2 text-sm text-gray-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          </Section>
        )}

        {/* Case study */}
        {caseStudy.problem && (
          <Section title="The Problem" icon={Target}>
            <p className="max-w-4xl leading-8 text-gray-400">
              {caseStudy.problem}
            </p>
          </Section>
        )}

        {caseStudy.solution && (
          <Section title="The Solution" icon={Lightbulb}>
            <p className="max-w-4xl leading-8 text-gray-400">
              {caseStudy.solution}
            </p>
          </Section>
        )}

        {caseStudy.architecture?.length > 0 && (
          <Section title="System Architecture" icon={Layers3}>
            {renderList(caseStudy.architecture)}
          </Section>
        )}

        {caseStudy.features?.length > 0 && (
          <Section title="Key Features" icon={CheckCircle2}>
            {renderList(caseStudy.features)}
          </Section>
        )}

        {caseStudy.challenges?.length > 0 && (
          <Section title="Challenges" icon={Target}>
            {renderList(caseStudy.challenges)}
          </Section>
        )}

        {caseStudy.contributions?.length > 0 && (
          <Section title="My Contributions" icon={Code2}>
            {renderList(caseStudy.contributions)}
          </Section>
        )}

        {caseStudy.learnings?.length > 0 && (
          <Section title="What I Learned" icon={BookOpen}>
            {renderList(caseStudy.learnings)}
          </Section>
        )}

        {/* Collaboration details */}
        {Object.values(collaboration).some(Boolean) && (
          <Section title="Collaboration" icon={Users}>
            <div className="grid gap-4 sm:grid-cols-2">
              {collaboration.type && (
                <div className="rounded-xl border border-white/10 bg-gray-900/60 p-5">
                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    Project Type
                  </p>
                  <p className="mt-2 text-gray-200">
                    {collaboration.type}
                  </p>
                </div>
              )}

              {collaboration.role && (
                <div className="rounded-xl border border-white/10 bg-gray-900/60 p-5">
                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    My Role
                  </p>
                  <p className="mt-2 text-gray-200">
                    {collaboration.role}
                  </p>
                </div>
              )}

              {collaboration.teamSize && (
                <div className="rounded-xl border border-white/10 bg-gray-900/60 p-5">
                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    Team Size
                  </p>
                  <p className="mt-2 text-gray-200">
                    {collaboration.teamSize}
                  </p>
                </div>
              )}
            </div>

            {collaboration.contributors?.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold text-gray-200">
                  Contributors
                </h3>
                {renderList(collaboration.contributors, Users)}
              </div>
            )}
          </Section>
        )}

        {/* Gallery */}
        {gallery.length > 0 && (
          <Section title="Project Gallery" icon={Layers3}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {gallery.map((image, index) => (
                <figure
                  key={`${image.src}-${index}`}
                  className="overflow-hidden rounded-xl border border-white/10 bg-gray-900"
                >
                  <img
                    src={image.src}
                    alt={image.alt || `${project.title} screenshot ${index + 1}`}
                    loading="lazy"
                    className="aspect-video w-full object-cover transition-transform duration-500 hover:scale-105"
                  />

                  {image.caption && (
                    <figcaption className="px-4 py-3 text-sm text-gray-500">
                      {image.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </Section>
        )}

        {/* Bottom navigation */}
        <div className="mt-12 border-t border-white/10 pt-10 text-center">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 font-semibold text-gray-950 transition hover:bg-amber-300"
          >
            <ArrowLeft size={17} />
            Explore More Projects
          </Link>
        </div>
      </div>
    </main>
  );
};

export default ProjectDetails;
