import type { Metadata } from "next";
import EnskildFirmaCalculator from "./EnskildFirmaCalculator";

export const metadata: Metadata = {
  title: "Räkna ut skatt i enskild firma 2026 — Kalkylator",
  description:
    "Beräkna hur mycket skatt du betalar i din enskilda firma. Räkna ut egenavgifter, kommunalskatt och statlig skatt enkelt och snabbt.",
  alternates: { canonical: "/skatt-enskild-firma" },
  openGraph: {
    title: "Räkna ut skatt i enskild firma 2026 — Kalkylator",
    description:
      "Beräkna hur mycket skatt du betalar i din enskilda firma. Räkna ut egenavgifter, kommunalskatt och statlig skatt.",
    url: "/skatt-enskild-firma",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Hur mycket skatt betalar man i enskild firma?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "I en enskild firma betalar du egenavgifter (ca 28,97% efter schablonavdrag), kommunalskatt (ca 30-35%) och eventuellt statlig skatt (20% på inkomst över 613 900 kr). Den totala skattesatsen varierar beroende på din inkomst och kommun.",
      },
    },
    {
      "@type": "Question",
      name: "Vad är egenavgifter i enskild firma?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Egenavgifter är sociala avgifter som du som enskild näringsidkare betalar själv. De motsvarar arbetsgivaravgifterna för anställda och uppgår till cirka 28,97% av vinsten efter schablonavdrag. Egenavgifterna är avdragsgilla.",
      },
    },
    {
      "@type": "Question",
      name: "Hur räknar man ut vinsten i enskild firma?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Vinsten (resultatet) i en enskild firma beräknas som omsättning minus alla avdragsgilla kostnader. Från vinsten dras sedan egenavgifter och grundavdrag innan kommunal- och statlig skatt beräknas.",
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
      <EnskildFirmaCalculator />
    </>
  );
}
