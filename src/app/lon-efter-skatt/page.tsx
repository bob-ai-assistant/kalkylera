import type { Metadata } from "next";
import LonEfterSkattCalculator from "./LonEfterSkattCalculator";

export const metadata: Metadata = {
  title: "Lön efter skatt 2026 — Räkna ut nettolön",
  description:
    "Räkna ut din lön efter skatt 2026. Se nettolön med kommunalskatt, jobbskatteavdrag och eventuell kyrkoavgift.",
  alternates: { canonical: "/lon-efter-skatt" },
  openGraph: {
    title: "Lön efter skatt 2026 — Räkna ut nettolön",
    description: "Räkna ut din lön efter skatt 2026. Se nettolön med jobbskatteavdrag.",
    url: "/lon-efter-skatt",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Hur mycket skatt betalar man på lönen?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Skatten på din lön beror på vilken kommun du bor i och hur hög din inkomst är. Kommunalskatten varierar mellan ca 29-35%. Med jobbskatteavdraget blir den effektiva skattesatsen lägre. Statlig skatt på 20% tillkommer för månadsinkomster över ca 51 000 kr.",
      },
    },
    {
      "@type": "Question",
      name: "Vad är jobbskatteavdrag?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Jobbskatteavdraget är en skattereduktion som minskar skatten på arbetsinkomster. Det innebär att du betalar mindre skatt på din lön. Avdraget beräknas automatiskt och du behöver inte ansöka om det.",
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
      <LonEfterSkattCalculator />
    </>
  );
}
