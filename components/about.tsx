import Image from "next/image";

export function About() {
  return (
    <section id="about" className="border-b border-border/70 bg-secondary/40">
      <div className="container grid gap-12 py-20 md:grid-cols-5 md:py-28">
        <div className="md:col-span-2">
          <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/reporter-photo-cropped.jpg"
              alt="Portrait of the founder of Legacy Stenography"
              fill
              sizes="(min-width: 768px) 30vw, 80vw"
              className="object-cover"
            />
          </div>
          <p className="mt-6 font-serif text-sm uppercase tracking-[0.25em] text-accent">
            About Me
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight md:text-4xl">
            37 years of listening for a living.
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-foreground/90 md:col-span-3">
          <p>
            I&apos;ve spent 37 years as a court reporter &mdash; both as an
            official and freelance stenographer &mdash; creating verbatim,
            word-for-word transcripts for legal proceedings. It&apos;s a skill
            not everyone has: capturing exactly what someone says, in their
            own words, without losing a syllable of it.
          </p>
          <p>
            As I got closer to retirement from full-time legal stenography, I
            realized I could put that same skill to a very different, far
            more personal use: capturing the memories of people to be shared
            with the loved ones they leave behind &mdash; their childhood,
            the lessons they learned, favorite family recipes, and the
            photographs that go with them.
          </p>
          <p>
            This is something I wish, more than almost anything, that I had
            done while my own parents were still alive. Legacy Stenography
            exists so that other families don&apos;t have to feel that same
            loss.
          </p>
        </div>
      </div>
    </section>
  );
}
