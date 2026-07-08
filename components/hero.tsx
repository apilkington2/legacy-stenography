import Image from "next/image";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border/70">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--accent)/0.12),transparent_55%)]" />
      <div className="container relative grid gap-12 py-20 md:grid-cols-2 md:items-center md:py-28">
        <div className="flex flex-col items-start gap-6">
          <p className="font-serif text-sm uppercase tracking-[0.25em] text-accent">
            Legacy Stenography
          </p>
          <h1 className="text-balance font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl lg:text-6xl">
            Your Stories. Their Words. A Legacy Preserved Forever.
          </h1>
          <p className="max-w-xl text-balance text-lg leading-relaxed text-muted-foreground md:text-xl">
            Every life is a collection of fleeting moments, hard-won wisdom, and
            deeply rooted love. Too often, those priceless family stories stay
            locked in aging memories and fading photo albums. We interview your
            parents or grandparents and transform their lived experience into a
            beautifully bound, professionally curated hardcover book &mdash; a
            physical heirloom your family will hold onto for generations.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a href="#contact" className={cn(buttonVariants({ size: "lg" }))}>
              Start the Conversation
            </a>
            <a
              href="#process"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              See How It Works
            </a>
          </div>
        </div>

        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl shadow-xl">
          <Image
            src="/header-photo.jpg"
            alt="A daughter walking with her grandmother through a sunlit field"
            fill
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
