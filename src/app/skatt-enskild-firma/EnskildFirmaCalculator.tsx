"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/CalculatorLayout";
import InputField from "@/components/InputField";
import SelectField from "@/components/SelectField";
import ResultCard from "@/components/ResultCard";
import BreakdownTable from "@/components/BreakdownTable";
import BarChart from "@/components/BarChart";
import FAQSection from "@/components/FAQSection";
import { kommuner } from "@/lib/kommuner";
import { formatKr, parseNumber } from "@/lib/format";

const kommunOptions = kommuner.map((k) => ({
  label: `${k.name} (${k.rate.toFixed(2)}%)`,
  value: k.rate.toString(),
}));

export default function EnskildFirmaCalculator() {
  const [omsattning, setOmsattning] = useState("500000");
  const [kostnader, setKostnader] = useState("100000");
  const [kommunRate, setKommunRate] = useState("32.41");

  const result = useMemo(() => {
    const oms = parseNumber(omsattning);
    const kost = parseNumber(kostnader);
    const rate = parseFloat(kommunRate) / 100;

    const resultat = Math.max(oms - kost, 0);

    // Egenavgifter: full rate ~28.97% after schablonavdrag
    const egenavgifter = resultat * 0.2897;

    const beskattningsbarInkomst = resultat - egenavgifter;

    // Grundavdrag simplified
    const grundavdrag = Math.min(50000, beskattningsbarInkomst);

    const inkomstEfterGrundavdrag = Math.max(
      beskattningsbarInkomst - grundavdrag,
      0
    );

    // Kommunalskatt
    const kommunalskatt = inkomstEfterGrundavdrag * rate;

    // Statlig skatt: 20% above 613,900 kr
    const statligBreakpoint = 613900;
    const statligSkatt =
      beskattningsbarInkomst > statligBreakpoint
        ? (beskattningsbarInkomst - statligBreakpoint) * 0.2
        : 0;

    const totalSkatt = kommunalskatt + statligSkatt + egenavgifter;
    const kvarEfterSkatt = resultat - totalSkatt;

    return {
      resultat,
      egenavgifter,
      beskattningsbarInkomst,
      grundavdrag,
      kommunalskatt,
      statligSkatt,
      totalSkatt,
      kvarEfterSkatt,
    };
  }, [omsattning, kostnader, kommunRate]);

  return (
    <CalculatorLayout title="Räkna ut skatt i enskild firma 2026">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div>
          <InputField
            label="Omsättning"
            value={omsattning}
            onChange={setOmsattning}
          />
          <InputField
            label="Kostnader / avdrag"
            value={kostnader}
            onChange={setKostnader}
          />
          <SelectField
            label="Kommun"
            value={kommunRate}
            onChange={setKommunRate}
            options={kommunOptions}
          />
        </div>
        <div className="space-y-4">
          <ResultCard
            label="Kvar efter skatt"
            value={formatKr(result.kvarEfterSkatt)}
            highlight
            subtext={`av ${formatKr(result.resultat)} i resultat`}
          />
          <ResultCard
            label="Total skatt och avgifter"
            value={formatKr(result.totalSkatt)}
            subtext={
              result.resultat > 0
                ? `${Math.round((result.totalSkatt / result.resultat) * 100)}% av resultatet`
                : undefined
            }
          />
        </div>
      </div>

      <div className="space-y-6">
        <BarChart
          segments={[
            { label: "Egenavgifter", value: result.egenavgifter, color: "#e53e3e" },
            { label: "Kommunalskatt", value: result.kommunalskatt, color: "#dd6b20" },
            { label: "Statlig skatt", value: result.statligSkatt, color: "#d69e2e" },
            { label: "Netto", value: Math.max(result.kvarEfterSkatt, 0), color: "#38a169" },
          ]}
          formatValue={formatKr}
        />

        <BreakdownTable
          title="Detaljerad beräkning"
          rows={[
            { label: "Omsättning", value: formatKr(parseNumber(omsattning)) },
            { label: "Kostnader / avdrag", value: `−${formatKr(parseNumber(kostnader))}` },
            { label: "Resultat", value: formatKr(result.resultat), bold: true },
            { label: "Egenavgifter (28,97%)", value: `−${formatKr(result.egenavgifter)}` },
            { label: "Beskattningsbar inkomst", value: formatKr(result.beskattningsbarInkomst), bold: true },
            { label: "Grundavdrag", value: `−${formatKr(result.grundavdrag)}`, indent: true },
            { label: "Kommunalskatt", value: `−${formatKr(result.kommunalskatt)}`, indent: true },
            { label: "Statlig skatt", value: `−${formatKr(result.statligSkatt)}`, indent: true },
            { label: "Total skatt och avgifter", value: formatKr(result.totalSkatt), bold: true },
            { label: "Kvar efter skatt", value: formatKr(result.kvarEfterSkatt), bold: true },
          ]}
        />
      </div>

      <FAQSection
        items={[
          {
            question: "Hur mycket skatt betalar man i enskild firma?",
            answer:
              "I en enskild firma betalar du egenavgifter (ca 28,97% efter schablonavdrag), kommunalskatt (ca 30–35%) och eventuellt statlig skatt (20% på inkomst över 613 900 kr). Den totala skattesatsen varierar beroende på din inkomst och vilken kommun du bor i.",
          },
          {
            question: "Vad är egenavgifter och hur beräknas de?",
            answer:
              "Egenavgifter är sociala avgifter du betalar som enskild näringsidkare. De beräknas på din vinst och uppgår till cirka 28,97% efter schablonavdraget. Egenavgifterna finansierar bland annat sjukförsäkring, pension och föräldraförsäkring.",
          },
          {
            question: "När betalar man statlig skatt i enskild firma?",
            answer:
              "Statlig inkomstskatt på 20% tillkommer på den del av din beskattningsbara förvärvsinkomst som överstiger 613 900 kr (2026). Det innebär att du bara betalar statlig skatt om din vinst efter egenavgifter överstiger denna gräns.",
          },
        ]}
      />

      <section className="mt-10 prose prose-gray max-w-none">
        <h2 className="text-2xl font-bold text-primary">
          Så fungerar skatt i enskild firma
        </h2>
        <p>
          Att driva enskild firma är den enklaste företagsformen i Sverige och
          passar många frilansare, konsulter och småföretagare. Men
          skattereglerna kan verka komplicerade. Här förklarar vi hur skatten
          beräknas steg för steg.
        </p>
        <p>
          Som enskild näringsidkare betalar du tre typer av skatt: egenavgifter,
          kommunalskatt och eventuellt statlig inkomstskatt. Egenavgifterna
          motsvarar de arbetsgivaravgifter som arbetsgivare betalar för sina
          anställda och uppgår 2026 till cirka 28,97% av vinsten efter
          schablonavdrag. Dessa avgifter finansierar din sjukförsäkring,
          pension, föräldrapenning och andra sociala förmåner.
        </p>
        <p>
          Efter att egenavgifterna dragits av beräknas din beskattningsbara
          inkomst. Från denna får du ett grundavdrag som varierar beroende på
          inkomstens storlek. Kommunalskatten, som inkluderar landstingsskatt,
          varierar mellan cirka 29% och 35% beroende på vilken kommun du bor i.
          Genomsnittlig kommunalskattesats i Sverige 2026 är cirka 32,41%.
        </p>
        <p>
          Om din beskattningsbara inkomst överstiger 613 900 kr tillkommer
          statlig inkomstskatt på 20%. Denna gräns kallas ibland
          &quot;skiktgränsen&quot; och justeras årligen.
        </p>
        <p>
          Vår kalkylator ger dig en snabb uppskattning av din skatt baserat på
          2026 års regler. Tänk på att det finns ytterligare avdragsmöjligheter
          som kan påverka din slutliga skatt, exempelvis avsättning till
          periodiseringsfond och räntefördelning. Kontakta Skatteverket eller en
          auktoriserad revisor för personlig rådgivning.
        </p>
      </section>
    </CalculatorLayout>
  );
}
