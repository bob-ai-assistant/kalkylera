import type { Metadata } from "next";
import RotAvdragCalculator from "./RotAvdragCalculator";

export const metadata: Metadata = {
  title: "ROT-avdrag kalkylator 2026 — Räkna ut din besparing",
  description:
    "Räkna ut ditt ROT-avdrag 2026. Se hur mycket du sparar på hantverkstjänster med 30% skattereduktion.",
  alternates: { canonical: "/rot-avdrag" },
  openGraph: {
    title: "ROT-avdrag kalkylator 2026 — Räkna ut din besparing",
    description: "Räkna ut ditt ROT-avdrag 2026. Se hur mycket du sparar på hantverkstjänster.",
    url: "/rot-avdrag",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Hur mycket är ROT-avdraget 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ROT-avdraget ger dig 30% skattereduktion på arbetskostnaden (inklusive moms). Maxbeloppet är 50 000 kr per person och år.",
      },
    },
    {
      "@type": "Question",
      name: "Vilka arbeten ger rätt till ROT-avdrag?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ROT-avdrag gäller för reparation, underhåll samt om- och tillbyggnad av din bostad. Exempel: renovering av badrum, kök, målning, fasadarbeten, elinstallationer, VVS-arbeten.",
      },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RotAvdragCalculator />
    </>
  );
}
