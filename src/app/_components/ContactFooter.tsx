import { ArrowUpRight } from "lucide-react";

const EMAIL = "dekelasis@gmail.com";
const PROFILES = [
  { label: "GitHub", href: "https://github.com/DekelAshush" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dekel-ashush/" },
];

export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-zinc-800 px-6 pb-28 pt-20 sm:px-12 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
          Contact
        </h2>
        <p className="mt-4 max-w-xl text-lg text-zinc-300">
          Open to software engineering, full-stack development, AI, and
          cybersecurity opportunities.
        </p>
        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <a
            href={`mailto:${EMAIL}?subject=Hello%20from%20your%20portfolio`}
            className="w-fit text-2xl font-semibold tracking-tight text-emerald-400 underline decoration-emerald-400/40 decoration-2 underline-offset-8 transition-colors hover:decoration-emerald-400 sm:text-4xl"
          >
            {EMAIL}
          </a>
          <div className="flex gap-8">
            {PROFILES.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 py-1 text-zinc-200 transition-colors hover:text-emerald-400"
              >
                {label}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>
        <p className="mt-16 text-sm text-zinc-500">
          © {new Date().getFullYear()} Dekel Ashush
        </p>
      </div>
    </footer>
  );
}
