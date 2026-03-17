import type { Metadata } from "next";
import ArbetsgivaravgifterCalculator from "./ArbetsgivaravgifterCalculator";

export const metadata: Metadata = {
  title: "Räkna ut arbetsgivaravgifter 2026 — Kalkylator",
  description:
    "Beräkna arbetsgivaravgifter 2026. Se total kostnad per anställd med hänsyn till ålder och lön.",
  alternates: { canonical: "/arbetsgivaravgifter" },
  openGraph: {
    title: "Räkna ut arbetsgivaravgifter 2026 — Kalkylator",
    description: "Beräkna arbetsgivaravgifter 2026. Se total kostnad per anställd.",
    url: "/arbetsgivaravgifter",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Hur mycket är arbetsgivaravgifterna 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Den normala arbetsgivaravgiften 2026 är 31,42% av bruttolönen. För anställda under 26 år gäller en reducerad avgift på 10,21% på lön upp till 25 000 kr/månad.",
      },
    },
    {
      "@type": "Question",
      name: "Vad ingår i arbetsgivaravgifterna?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Arbetsgivaravgifterna inkluderar ålderspensionsavgift, sjukförsäkringsavgift, föräldraförsäkringsavgift, arbetsskadeavgift, arbetsmarknadsavgift, efterlevandepensionsavgift och allmän löneavgift.",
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
      <ArbetsgivaravgifterCalculator />
    </>
  );
}
