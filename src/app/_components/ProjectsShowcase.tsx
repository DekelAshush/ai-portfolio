import Image from "next/image";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Globe,
  Lock,
  Sparkles,
} from "lucide-react";
import { projects } from "@/data/projects";
import { resolveVideoUrl } from "@/lib/resolveVideoUrl";
import type { Project } from "@/types/project";
import { ProjectVideo } from "./ProjectVideo";

/** Card copy and images, keyed by project id. Projects with a video use the image as its poster. The full descriptions stay in projects.ts. */
const SHOWCASE: Record<
  string,
  { summary: string; image: string; position?: string }
> = {
  "1": {
    summary:
      "Describe a game, get a playable version, then refine and share it. No coding needed.",
    image: "/projectsVideos/playstre-poster.jpg",
  },
  "8": {
    summary:
      "Hebrew and English hotel site with live availability, direct booking, and online payment.",
    image: "/projectsVideos/hotel48.jpg",
  },
  "2": {
    summary:
      "Finds job listings, scores how well each one fits your profile, and tracks applications.",
    image: "/projectsVideos/ai-job-assistant-poster.jpg",
  },
  "7": {
    summary: "Bilingual short-stay site with live dates and rates.",
    image: "/projectsVideos/more-apartments.jpg",
  },
  "9": {
    summary: "Shared monthly expenses and receipts for two people.",
    image: "/projectsVideos/pazexpense.jpg",
  },
  "5": {
    summary: "Hebrew site for a professional numerology practice.",
    image: "/projectsVideos/soul-digits.jpg",
    position: "object-left",
  },
  "3": {
    summary: "Weather by city, ZIP code, or GPS, with saved records.",
    image: "/projectsVideos/weather-poster.jpg",
  },
  "4": {
    summary: "Detects faces in images using the Clarifai API.",
    image: "/projectsVideos/face-recognition-poster.jpg",
  },
  "6": {
    summary: "My first React project: a searchable robot directory.",
    image: "/projectsVideos/Robo.png",
  },
};

const LEAD_ID = "1";
const FEATURED_IDS = ["8", "2"];
const MORE_IDS = ["7", "9", "5", "3", "4", "6"];

const byId = (id: string): Project => {
  const project = projects.find((p) => p.id === id);
  if (!project) throw new Error(`Unknown project id: ${id}`);
  return project;
};

/** LinkedIn logo — `Linkedin` in lucide-react is deprecated (brand icons). */
function LinkedInIcon({ className }: { className?: string; "aria-hidden"?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const buttonClass =
  "relative z-10 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors";

const BUTTON_COLORS = {
  website:
    "border-sky-500/30 bg-sky-500/10 text-sky-300 hover:border-sky-500/60 hover:bg-sky-500/20",
  beta: "border-amber-500/40 bg-amber-500/10 text-amber-200 hover:border-amber-500/60 hover:bg-amber-500/20",
  demo: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:border-emerald-500/60 hover:bg-emerald-500/20",
  code: "border-zinc-600/60 bg-zinc-800/40 text-zinc-300 hover:border-zinc-500 hover:bg-zinc-700/40",
  linkedin:
    "border-[#0A66C2]/35 bg-[#0A66C2]/10 text-[#70b7ff] hover:border-[#0A66C2]/60 hover:bg-[#0A66C2]/20",
};

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { label: "Website", href: project.projectUrl, Icon: Globe, color: BUTTON_COLORS.website },
    { label: "Join Beta", href: project.betaUrl, Icon: Sparkles, color: BUTTON_COLORS.beta },
    {
      label: "Live Demo",
      href: resolveVideoUrl(project.liveDemoUrl),
      Icon: ExternalLink,
      color: BUTTON_COLORS.demo,
    },
    {
      label: "GitHub Repo",
      href: project.githubPrivate ? undefined : project.githubUrl,
      Icon: Code2,
      color: BUTTON_COLORS.code,
    },
    {
      label: "LinkedIn",
      href: project.linkedinUrl,
      Icon: LinkedInIcon,
      color: BUTTON_COLORS.linkedin,
    },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {links.map(({ label, href, Icon, color }) =>
        href ? (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass} ${color}`}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {label}
          </a>
        ) : null,
      )}
      {project.githubPrivate && (
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-zinc-600/50 bg-zinc-900/40 px-3 py-1.5 text-xs font-medium text-zinc-400">
          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden />
          Private repository
        </span>
      )}
    </div>
  );
}

type Size = "lead" | "featured" | "small";

function ShowcaseCard({ id, size }: { id: string; size: Size }) {
  const project = byId(id);
  const { summary, image, position } = SHOWCASE[id];
  const lead = size === "lead";
  const video = resolveVideoUrl(project.videoSrc);

  return (
    <article
      className={`group relative ${lead ? "grid items-center gap-6 lg:grid-cols-[1.7fr_1fr] lg:gap-12" : ""}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-900 ring-1 ring-white/10 transition group-hover:ring-emerald-400/60">
        {video ? (
          <ProjectVideo
            src={video}
            poster={image}
            title={project.title}
            // Slightly oversized to crop the browser bar out of the recordings.
            className={
              lead
                ? "absolute inset-0 h-full w-full scale-110 object-cover"
                : "absolute bottom-0 left-0 h-[110%] w-full max-w-none object-cover"
            }
          />
        ) : (
          <Image
            src={image}
            alt={`${project.title} screenshot`}
            fill
            priority={lead}
            className={`object-cover ${position ?? "object-top"}`}
            sizes={
              lead
                ? "(max-width: 1024px) 100vw, 800px"
                : size === "featured"
                  ? "(max-width: 768px) 100vw, 640px"
                  : "(max-width: 640px) 100vw, 420px"
            }
          />
        )}
      </div>

      <div className={lead ? "" : "mt-5"}>
        <h3
          className={`font-semibold tracking-tight text-zinc-50 ${
            lead ? "text-3xl sm:text-4xl" : size === "featured" ? "text-2xl" : "text-lg"
          }`}
        >
          {/* The stretched ::after makes the whole card open the live site. */}
          <a
            href={project.projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors after:absolute after:inset-0 after:rounded-xl group-hover:text-emerald-400 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-emerald-400"
          >
            {project.title}
            <ArrowUpRight className="h-[0.8em] w-[0.8em]" aria-hidden />
          </a>
          {project.productStage && (
            <span className="ml-3 align-middle text-sm font-normal tracking-normal text-zinc-400">
              In {project.productStage}
            </span>
          )}
        </h3>
        <p
          className={`mt-2 max-w-prose leading-relaxed text-zinc-300 ${
            lead ? "text-lg" : size === "small" ? "text-sm" : ""
          }`}
        >
          {summary}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-zinc-700/60 bg-zinc-800/40 px-2 py-0.5 text-xs font-medium text-zinc-300"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export function ProjectsShowcase() {
  const coursework = projects.filter((p) => p.category === "coursework");

  return (
    <section id="projects" className="px-6 py-20 sm:px-12 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
          Projects
        </h2>

        <div className="mt-10">
          <ShowcaseCard id={LEAD_ID} size="lead" />
        </div>

        <div className="mt-20 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {FEATURED_IDS.map((id) => (
            <ShowcaseCard key={id} id={id} size="featured" />
          ))}
        </div>

        <div className="mt-20 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {MORE_IDS.map((id) => (
            <ShowcaseCard key={id} id={id} size="small" />
          ))}
        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-[1fr_2.4fr] lg:gap-12">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-50">
              Coursework and smaller projects
            </h3>
            <p className="mt-2 text-zinc-400">
              University work, systems projects, and smaller apps.
            </p>
          </div>
          <ul className="divide-y divide-zinc-800">
            {coursework.map((project) => (
              <li key={project.id}>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-6 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <span className="font-medium text-zinc-100 transition-colors group-hover:text-emerald-400">
                    {project.title}
                  </span>
                  <span className="flex items-center gap-3 text-right text-sm text-zinc-400">
                    {project.technologies.join(", ")}
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-colors group-hover:text-emerald-400"
                      aria-hidden
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
