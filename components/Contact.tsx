import { socialLinks } from "@/lib/data";
import FadeIn from "@/components/FadeIn";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-2xl">
        <FadeIn className="mb-8 text-center sm:mb-12">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent-light">
            Contact
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            Let&apos;s work together
          </h2>
          <p className="mx-auto mt-4 max-w-lg px-2 text-sm text-muted sm:text-base">
            Have a project in mind or just want to say hello? Fill out the form
            below or reach out directly — I&apos;d love to hear from you.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <ContactForm />
        </FadeIn>

        <FadeIn delay={0.25} className="mt-10 text-center sm:mt-12">
          <p className="mb-4 text-sm text-muted">Or find me on</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-muted transition-colors hover:text-accent-light"
              >
                {link.label}
              </a>
            ))}
          </div>
          <p className="mt-6">
            <a
              href="mailto:hello@example.com"
              className="text-accent-light transition-colors hover:text-accent"
            >
              hello@example.com
            </a>
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
