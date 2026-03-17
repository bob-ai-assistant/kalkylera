"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/CalculatorLayout";
import InputField from "@/components/InputField";
import SelectField from "@/components/SelectField";
import ResultCard from "@/components/ResultCard";
import BreakdownTable from "@/components/BreakdownTable";
import FAQSection from "@/components/FAQSection";
import { formatKr, parseNumber } from "@/lib/format";

const aldersOptions = [
  { label: "Under 26 år (reducerad avgift)", value: "young" },
  { label: "26–65 år (normal avgift 31,42%)", value: "normal" },
  { label: "Över 65 år (reducerad avgift)", value: "senior" },
];

export default function ArbetsgivaravgifterCalculator() {
  const [bruttolon, setBruttolon] = useState("35000");
  const [antalAnstallda, setAntalAnstallda] = useState("1");
  const [alder, setAlder] = useState("normal");

  const result = useMemo(() => {
    const lon = parseNumber(bruttolon);
    const antal = Math.max(1, Math.min(100, parseInt(antalAnstallda) || 1));

    let avgiftRate: number;
    let avgiftBeskrivning: string;

    if (alder === "young") {
      // Under 26: 10.21% on salary up to 25,000, normal on excess
      const reducedPart = Math.min(lon, 25000);
      const normalPart = Math.max(lon - 25000, 0);
      const avgift = reducedPart * 0.1021 + normalPart * 0.3142;
      avgiftRate = lon > 0 ? avgift / lon : 0;
      avgiftBeskrivning = "10,21% (upp till 25 000 kr)";

      const totalPerAntalld = lon + avgift;
      const totalPerManad = totalPerAntalld * antal;
      const totalPerAr = totalPerManad * 12;

      return { avgift, avgiftRate, avgiftBeskrivning, lon, antal, totalPerAntalld, totalPerManad, totalPerAr };
    } else if (alder === "senior") {
      avgiftRate = 0.1021;
      avgiftBeskrivning = "10,21% (reducerad, över 65)";
    } else {
      avgiftRate = 0.3142;
      avgiftBeskrivning = "31,42%";
    }

    const avgift = lon * avgiftRate;
    const totalPerAntalld = lon + avgift;
    const totalPerManad = totalPerAntalld * antal;
    const totalPerAr = totalPerManad * 12;

    return { avgift, avgiftRate, avgiftBeskrivning, lon, antal, totalPerAntalld, totalPerManad, totalPerAr };
  }, [bruttolon, antalAnstallda, alder]);

  return (
    <CalculatorLayout title="Räkna ut arbetsgivaravgifter 2026">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div>
          <InputField
            label="Bruttolön per månad"
            value={bruttolon}
            onChange={setBruttolon}
            suffix="kr/mån"
          />
          <InputField
            label="Antal anställda"
            value={antalAnstallda}
            onChange={setAntalAnstallda}
            suffix="st"
          />
          <SelectField
            label="Åldersgrupp"
            value={alder}
            onChange={setAlder}
            options={aldersOptions}
          />
        </div>
        <div className="space-y-4">
          <ResultCard
            label="Total kostnad per anställd/månad"
            value={formatKr(result.totalPerAntalld)}
            highlight
            subtext={`Lön ${formatKr(result.lon)} + avgift ${formatKr(result.avgift)}`}
          />
          <ResultCard
            label="Arbetsgivaravgift per anställd"
            value={formatKr(result.avgift)}
            subtext={`${result.avgiftBeskrivning}`}
          />
        </div>
      </div>

      <BreakdownTable
        title="Kostnadsöversikt"
        rows={[
          { label: "Bruttolön per månad", value: formatKr(result.lon) },
          { label: `Arbetsgivaravgift (${result.avgiftBeskrivning})`, value: formatKr(result.avgift) },
          { label: "Total kostnad per anställd/månad", value: formatKr(result.totalPerAntalld), bold: true },
          { label: `Total per månad (${result.antal} anställda)`, value: formatKr(result.totalPerManad), bold: true },
          { label: `Total per år (${result.antal} anställda)`, value: formatKr(result.totalPerAr), bold: true },
        ]}
      />

      <FAQSection
        items={[
          {
            question: "Hur mycket är arbetsgivaravgifterna 2026?",
            answer:
              "Den normala arbetsgivaravgiften 2026 är 31,42% av bruttolönen. Avgiften betalas av arbetsgivaren utöver den anställdes bruttolön och inkluderar sociala avgifter som pension, sjukförsäkring och föräldraförsäkring.",
          },
          {
            question: "Finns det reducerade arbetsgivaravgifter?",
            answer:
              "Ja, för anställda under 26 år gäller en reducerad avgift på 10,21% på lön upp till 25 000 kr per månad. Även för anställda över 65 år gäller reducerade avgifter. Dessa regler syftar till att göra det billigare att anställa unga och äldre.",
          },
          {
            question: "Vad ingår i arbetsgivaravgifterna?",
            answer:
              "Arbetsgivaravgifterna består av ålderspensionsavgift (10,21%), sjukförsäkringsavgift (3,55%), föräldraförsäkringsavgift (2,60%), arbetsskadeavgift (0,20%), arbetsmarknadsavgift (2,64%), efterlevandepensionsavgift (0,60%) och allmän löneavgift (11,62%).",
          },
        ]}
      />

      <section className="mt-10 prose prose-gray max-w-none">
        <h2 className="text-2xl font-bold text-primary">Så fungerar arbetsgivaravgifter</h2>
        <p>
          Arbetsgivaravgifter är lagstadgade avgifter som alla arbetsgivare i Sverige betalar
          utöver den anställdes bruttolön. Avgiften uppgår 2026 till 31,42% av bruttolönen
          för anställda mellan 26 och 65 år. Det innebär att en anställd med 30 000 kr i
          bruttolön kostar arbetsgivaren totalt 39 426 kr per månad.
        </p>
        <p>
          Avgifterna finansierar det svenska socialförsäkringssystemet, inklusive
          ålderspension, sjukförsäkring, föräldrapenning och arbetslöshetsförsäkring. Den
          största delen utgörs av ålderspensionsavgiften (10,21%) och den allmänna
          löneavgiften (11,62%).
        </p>
        <p>
          För att stimulera anställning av unga finns reducerade avgifter för anställda
          under 26 år. Dessa betalar bara 10,21% i arbetsgivaravgift på lön upp till
          25 000 kr per månad. På lönedelar över 25 000 kr gäller full avgift. Liknande
          reduktion finns för anställda som fyllt 65 år.
        </p>
        <p>
          Som arbetsgivare är det viktigt att ta med arbetsgivaravgifterna i din
          budgetering. Vår kalkylator hjälper dig att snabbt beräkna den totala
          personalkostnaden per månad och år, oavsett om du har en eller hundra anställda.
        </p>
      </section>
    </CalculatorLayout>
  );
}
