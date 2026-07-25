import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Layers, Rocket, Smartphone, Wallet } from "lucide-react";

const props = [
  {
    icon: Rocket,
    title: "Instant Delivery",
    description:
      "Your download and library access unlock the second payment clears — no waiting, no shipping.",
  },
  {
    icon: Smartphone,
    title: "Read Anywhere",
    description:
      "EPUB and PDF formats that work on every e-reader, tablet, and phone you own.",
  },
  {
    icon: Wallet,
    title: "Transparent Pricing",
    description:
      "One fair price, no subscriptions or hidden renewal fees. What you see is what you pay.",
  },
  {
    icon: Layers,
    title: "Lifetime Access",
    description:
      "Every purchase lives in your account forever. Lose your device, keep your library.",
  },
];

export function ValueProps() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why Inkwell"
          title="Built for readers who buy online every day"
          description="The same trust signals and polish you expect from a world-class checkout — applied to books."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {props.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950">
                <Icon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
