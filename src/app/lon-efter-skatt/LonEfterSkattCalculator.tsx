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

const kyrkoOptions = [
  { label: "Nej", value: "no" },
  { label: "Ja (ca 1%)", value: "yes" },
];

export default function LonEfterSkattCalculator() {
  const [bruttolon, setBruttolon] = useState("35000");
  const [kommunRate, setKommunRate] = useState("32.41");
  const [kyrkoavgift, setKyrkoavgift] = useState("no");

  const result = useMemo(() => {
    const lon = parseNumber(bruttolon);
    const rate = parseFloat(kommunRate) / 100;
    const kyrkoRate = kyrkoavgift === "yes" ? 0.01 : 0;
    const arsinkomst = lon * 12;

    // Grundavdrag (simplified)
    const grundavdragAr = Math.min(50000, arsinkomst);
    const grundavdragManad = grundavdragAr / 12;

    const beskattningsbarInkomstManad = Math.max(lon - grundavdragManad, 0);

    // Kommunalskatt
    const kommunalskatt = beskattningsbarInkomstManad * rate;

    // Statlig skatt: 20% on annual income above 613,900 kr
    const statligBreakpointManad = 613900 / 12;
    const statligSkatt =
      lon > statligBreakpointManad
        ? (lon - statligBreakpointManad) * 0.2
        : 0;

    // Jobbskatteavdrag (simplified formula approximation)
    // Approximate: ~25% of income up to ~13,000 kr/month, declining for higher incomes
    const prisbasbelopp = 58800; // 2026 approximate
    const pbb = prisbasbelopp;
    let jobbskatteavdragAr: number;

    if (arsinkomst <= 0.91 * pbb) {
      jobbskatteavdragAr = arsinkomst * (rate + kyrkoRate - 0.10);
    } else if (arsinkomst <= 3.24 * pbb) {
      jobbskatteavdragAr =
        0.91 * pbb * (rate + kyrkoRate - 0.10) +
        (arsinkomst - 0.91 * pbb) * 0.332;
    } else if (arsinkomst <= 8.08 * pbb) {
      jobbskatteavdragAr =
        0.91 * pbb * (rate + kyrkoRate - 0.10) +
        (3.24 * pbb - 0.91 * pbb) * 0.332 +
        (arsinkomst - 3.24 * pbb) * 0.076;
    } else {
      jobbskatteavdragAr =
        0.91 * pbb * (rate + kyrkoRate - 0.10) +
        (3.24 * pbb - 0.91 * pbb) * 0.332 +
        (8.08 * pbb - 3.24 * pbb) * 0.076;
    }

    jobbskatteavdragAr = Math.max(jobbskatteavdragAr, 0);
    const jobbskatteavdrag = jobbskatteavdragAr / 12;

    // Kyrkoavgift
    const kyrka = lon * kyrkoRate;

    const totalSkatt = Math.max(
      kommunalskatt + statligSkatt + kyrka - jobbskatteavdrag,
      0
    );
    const nettolon = lon - totalSkatt;

    return {
      lon,
      kommunalskatt,
      statligSkatt,
      jobbskatteavdrag,
      kyrka,
      totalSkatt,
      nettolon,
      grundavdragManad,
    };
  }, [bruttolon, kommunRate, kyrkoavgift]);

  return (
    <CalculatorLayout title="Lön efter skatt 2026">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div>
          <InputField
            label="Bruttolön per månad"
            value={bruttolon}
            onChange={setBruttolon}
            suffix="kr/mån"
          />
          <SelectField
            label="Kommun"
            value={kommunRate}
            onChange={setKommunRate}
            options={kommunOptions}
          />
          <SelectField
            label="Kyrkoavgift"
            value={kyrkoavgift}
            onChange={setKyrkoavgift}
            options={kyrkoOptions}
          />
        </div>
        <div className="space-y-4">
          <ResultCard
            label="Nettolön per månad"
            value={formatKr(result.nettolon)}
            highlight
            subtext={`av ${formatKr(result.lon)} brutto`}
          />
          <ResultCard
            label="Total skatt per månad"
            value={formatKr(result.totalSkatt)}
            subtext={
              result.lon > 0
                ? `${Math.round((result.totalSkatt / result.lon) * 100)}% effektiv skattesats`
                : undefined
            }
          />
        </div>
      </div>

      <div className="space-y-6">
        <BarChart
          segments={[
            { label: "Kommunalskatt", value: result.kommunalskatt, color: "#e53e3e" },
            { label: "Statlig skatt", value: result.statligSkatt, color: "#d69e2e" },
            { label: "Kyrkoavgift", value: result.kyrka, color: "#805ad5" },
            { label: "Nettolön", value: Math.max(result.nettolon, 0), color: "#38a169" },
          ]}
          formatValue={formatKr}
        />

        <BreakdownTable
          title="Lönespecifikation"
          rows={[
            { label: "Bruttolön", value: formatKr(result.lon) },
            { label: "Grundavdrag (per månad)", value: `−${formatKr(result.grundavdragManad)}`, indent: true },
            { label: "Kommunalskatt", value: `−${formatKr(result.kommunalskatt)}` },
            { label: "Statlig skatt", value: `−${formatKr(result.statligSkatt)}` },
            ...(result.kyrka > 0
              ? [{ label: "Kyrkoavgift", value: `−${formatKr(result.kyrka)}` }]
              : []),
            { label: "Jobbskatteavdrag", value: `+${formatKr(result.jobbskatteavdrag)}` },
            { label: "Total skatt", value: `−${formatKr(result.totalSkatt)}`, bold: true },
            { label: "Nettolön", value: formatKr(result.nettolon), bold: true },
          ]}
        />
      </div>

      <FAQSection
        items={[
          {
            question: "Hur mycket skatt betalar man på lönen?",
            answer:
              "Skatten beror på vilken kommun du bor i och hur hög din inkomst är. Kommunalskatten ligger mellan ca 29–35%. Tack vare jobbskatteavdraget blir den effektiva skattesatsen lägre. Statlig skatt på 20% tillkommer för månadsinkomster över ca 51 000 kr brutto.",
          },
          {
            question: "Vad är jobbskatteavdrag?",
            answer:
              "Jobbskatteavdraget är en skattereduktion som automatiskt minskar skatten på din arbetsinkomst. Du behöver inte ansöka om det — det dras automatiskt. Avdraget är störst i förhållande till inkomsten vid lägre löner och minskar gradvis vid högre inkomster.",
          },
          {
            question: "Hur påverkar kommunen min skatt?",
            answer:
              "Kommunalskatten varierar kraftigt mellan kommuner i Sverige, från under 30% till över 35%. Denna skillnad kan motsvara flera tusen kronor per månad i skatt. Stockholm har till exempel en relativt låg kommunalskatt medan Umeå har en högre.",
          },
        ]}
      />

      <section className="mt-10 prose prose-gray max-w-none">
        <h2 className="text-2xl font-bold text-primary">Så beräknas din lön efter skatt</h2>
        <p>
          Att veta hur mycket du får kvar efter skatt är viktigt för din privatekonomiska
          planering. Din nettolön beror på flera faktorer: bruttolönen, vilken kommun du
          bor i, om du betalar kyrkoavgift och om du når gränsen för statlig inkomstskatt.
        </p>
        <p>
          Kommunalskatten är den största skatteposten för de flesta löntagare och varierar
          mellan cirka 29% och 35% beroende på kommun. Skatten inkluderar både den
          kommunala skatten och landstingsskatten. Exempelvis betalar du lägre skatt i Täby
          (29,68%) jämfört med Umeå (34,52%).
        </p>
        <p>
          Jobbskatteavdraget minskar skatten på din arbetsinkomst och beräknas automatiskt.
          Det gör att den effektiva skattesatsen blir lägre än den nominella
          kommunalskattesatsen. Avdraget är relativt sett störst vid lägre inkomster.
        </p>
        <p>
          Om din månadslön överstiger cirka 51 000 kr brutto tillkommer statlig
          inkomstskatt på 20% (skiktgränsen 2026 är 613 900 kr per år). Kyrkoavgiften
          ligger på cirka 1% och gäller dig som är medlem i Svenska kyrkan.
        </p>
        <p>
          Vår kalkylator ger dig en snabb uppskattning baserad på 2026 års skatteregler.
          Tänk på att din faktiska nettolön kan påverkas av ytterligare faktorer som
          pensionsavsättningar, fackavgift och eventuella förmåner.
        </p>
      </section>
    </CalculatorLayout>
  );
}
