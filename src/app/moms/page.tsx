import type { Metadata } from "next";
import MomsCalculator from "./MomsCalculator";

export const metadata: Metadata = {
  title: "Momskalkylator 2026 — Räkna ut moms enkelt",
  description:
    "Räkna ut moms med 25%, 12% eller 6%. Lägg till moms på ett belopp eller räkna ut momsen från ett totalpris.",
  alternates: { canonical: "/moms" },
  openGraph: {
    title: "Momskalkylator 2026 — Räkna ut moms enkelt",
    description: "Räkna ut moms med 25%, 12% eller 6% momssats.",
    url: "/moms",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Hur räknar man ut moms?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "För att lägga till moms: multiplicera beloppet med momssatsen (t.ex. × 1,25 för 25% moms). För att räkna ut momsen i ett pris: dela priset med 1,25 och subtrahera från totalen.",
      },
    },
    {
      "@type": "Question",
      name: "Vilka momssatser finns i Sverige?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sverige har tre momssatser: 25% (standardmoms, de flesta varor och tjänster), 12% (livsmedel, hotell, restaurang) och 6% (böcker, tidningar, kollektivtrafik, kultur).",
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
      <MomsCalculator />
    </>
  );
}
