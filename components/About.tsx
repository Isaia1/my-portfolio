import { skills } from "@/lib/data";
import FadeIn from "@/components/FadeIn";

export default function About() {
  return (
    <section id="about" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeIn className="mb-10 text-center sm:mb-16">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent-light">
            About Me
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            Building the web, one project at a time
          </h2>
        </FadeIn>

        <div className="grid items-start gap-8 md:gap-10 lg:grid-cols-2 lg:gap-12">
          <FadeIn delay={0.1} className="space-y-6 leading-relaxed text-muted">
            <p>
              I&apos;m a software developer with a passion for creating
              intuitive, accessible, and performant web applications. With
              experience across the full stack, I enjoy turning complex problems
              into simple, beautiful solutions.
            </p>
            <p>
              When I&apos;m not coding, you&apos;ll find me exploring new
              technologies, contributing to open source, or sharing knowledge
              with the developer community. I believe in continuous learning
              and pushing the boundaries of what&apos;s possible on the web.
            </p>
            <p>
              Currently open to new opportunities — whether that&apos;s
              freelance work, collaborations, or full-time roles. Let&apos;s
              build something great together.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="rounded-2xl border border-border bg-surface p-6 card-glow transition-all sm:p-8">
              <h3 className="mb-6 text-lg font-semibold">Skills & Technologies</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-surface-hover px-4 py-2 text-sm text-muted transition-colors hover:border-accent/40 hover:text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
