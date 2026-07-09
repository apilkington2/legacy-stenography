import { Card, CardContent, CardTitle } from "@/components/ui/card";

const STEPS = [
  {
    number: "01",
    title: "We talk about your family",
    description:
      "We start with a short conversation with you or your family to shape the questions around what matters most to preserve.",
  },
  {
    number: "02",
    title: "1–5 recorded interview sessions",
    description:
      "I sit down with your loved one for a series of hour-long interviews, using predesignated questions from your family or my own guided list.",
  },
  {
    number: "03",
    title: "Verbatim transcription",
    description:
      "Every session is transcribed word-for-word, then shaped into a warm, readable narrative in their own voice.",
  },
  {
    number: "04",
    title: "A bound hardcover heirloom",
    description:
      "The finished story is professionally curated and printed as a beautifully bound hardcover book — ready to be passed down.",
  },
];

const TOPICS = [
  "Childhood memories",
  "Their parents and parenting styles",
  "Youth and adolescence",
  "Adulthood and family life",
  "Wisdom and reflection",
  "Family lineage & family tree visuals",
  "Pop culture of their generation",
  "Final words of wisdom for future generations",
];

export function Process() {
  return (
    <section id="process" className="border-b border-border/70">
      <div className="container py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="font-serif text-sm uppercase tracking-[0.25em] text-accent">
            The Process
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight md:text-4xl">
            From conversation to keepsake.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Each book is tailor-made to what your family wants to preserve
            &mdash; there&apos;s no fixed script, only a starting point.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <Card key={step.number} className="bg-card">
              <CardContent className="pt-6">
                <span className="font-serif text-3xl font-semibold text-accent">
                  {step.number}
                </span>
                <CardTitle className="mt-3 text-xl">{step.title}</CardTitle>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 rounded-lg border border-border bg-secondary/40 p-8 md:p-10">
          <h3 className="font-serif text-2xl font-semibold">
            What we cover in the interviews
          </h3>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {TOPICS.map((topic) => (
              <li key={topic} className="flex items-start gap-2 text-foreground/90">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
