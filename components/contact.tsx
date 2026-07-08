import { ContactForm } from "@/components/contact-form";

export function Contact() {
  return (
    <section id="contact">
      <div className="container py-20 md:py-28">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-serif text-sm uppercase tracking-[0.25em] text-accent">
            Get In Touch
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Start preserving your family&apos;s story.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Tell me a bit about who you&apos;d like to interview, and
            I&apos;ll reach out to talk through the process and next steps.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
