import { Check } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const PACKAGES = [
  {
    name: "Essential",
    price: "$1,200",
    description: "A focused keepsake for one chapter of a life story.",
    features: [
      "1–2 hour-long interview sessions",
      "Verbatim transcription & light editing",
      "Softcover printed book (1 copy)",
      "Digital PDF copy included",
    ],
    highlighted: false,
  },
  {
    name: "Legacy",
    price: "$2,400",
    description: "Our most popular package — a full life story, cover to cover.",
    features: [
      "Up to 4 hour-long interview sessions",
      "Verbatim transcription & narrative editing",
      "Hardcover professionally bound book (2 copies)",
      "Family photo section",
      "Digital PDF copy included",
    ],
    highlighted: true,
  },
  {
    name: "Heirloom",
    price: "$3,800",
    description: "The complete family archive, built to last generations.",
    features: [
      "Up to 5 hour-long interview sessions",
      "Verbatim transcription & narrative editing",
      "Hardcover professionally bound book (4 copies)",
      "Family photo section & family tree visual",
      "Favorite family recipes section",
      "Digital PDF copy included",
    ],
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="border-b border-border/70 bg-secondary/40">
      <div className="container py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="font-serif text-sm uppercase tracking-[0.25em] text-accent">
            Packages
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Every family&apos;s story is different.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            These packages are a starting point — every book is tailor-made,
            and pricing can be adjusted based on session count, copies, and
            add-ons.{" "}
            <span className="italic text-muted-foreground">
              (Placeholder pricing — to be finalized.)
            </span>
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <Card
              key={pkg.name}
              className={cn(
                "flex flex-col",
                pkg.highlighted && "border-2 border-accent shadow-md"
              )}
            >
              <CardHeader>
                {pkg.highlighted && (
                  <span className="mb-2 inline-block w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-foreground">
                    Most Popular
                  </span>
                )}
                <CardTitle>{pkg.name}</CardTitle>
                <p className="font-serif text-4xl font-semibold text-foreground">
                  {pkg.price}
                </p>
                <CardDescription className="text-base">
                  {pkg.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <a
                  href="#contact"
                  className={cn(
                    buttonVariants({
                      variant: pkg.highlighted ? "default" : "outline",
                    }),
                    "w-full"
                  )}
                >
                  Inquire About This Package
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
