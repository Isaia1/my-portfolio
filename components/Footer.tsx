import { GitHubIcon, LinkedInIcon, TwitterIcon } from "@/components/icons/SocialIcons";
import { socialLinks } from "@/lib/data";

const iconMap = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Twitter: TwitterIcon,
} as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6">
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => {
            const Icon = iconMap[link.label as keyof typeof iconMap];

            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/10 hover:text-accent-light hover:shadow-lg hover:shadow-accent/10"
              >
                <Icon className="h-[18px] w-[18px] transition-transform group-hover:scale-110" />
              </a>
            );
          })}
        </div>

        <div className="flex w-full flex-col items-center justify-between gap-3 text-center sm:flex-row sm:gap-4 sm:text-left">
          <p className="text-xs text-muted sm:text-sm">
            &copy; {year} Isaiah. All rights reserved.
          </p>
          <p className="text-xs text-muted sm:text-sm">
            Built with{" "}
            <span className="text-accent-light">Next.js</span> &{" "}
            <span className="text-accent-light">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
