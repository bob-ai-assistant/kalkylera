"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/CalculatorLayout";
import InputField from "@/components/InputField";
import SelectField from "@/components/SelectField";
import ResultCard from "@/components/ResultCard";
import BreakdownTable from "@/components/BreakdownTable";
import FAQSection from "@/components/FAQSection";
import { formatKr, parseNumber } from "@/lib/format";

const momsOptions = [
  { label: "25% — Standard", value: "25" },
  { label: "12% — Livsmedel, hotell", value: "12" },
  { label: "6% — Böcker, kultur", value: "6" },
];

const riktningOptions = [
  { label: "Lägg till moms", value: "add" },
  { label: "Räkna ut moms från totalpris", value: "remove" },
];

export default function MomsCalculator() {
  const [belopp, setBelopp] = useState("10000");
  const [momssats, setMomssats] = useState("25");
  const [riktning, setRiktning] = useState("add");

  const result = useMemo(() => {
    const amount = parseNumber(belopp);
    const rate = parseFloat(momssats) / 100;

    if (riktning === "add") {
      const moms = amount * rate;
      const inklMoms = amount + moms;
      return { exklMoms: amount, moms, inklMoms };
    } else {
      const exklMoms = amount / (1 + rate);
      const moms = amount - exklMoms;
      return { exklMoms, moms, inklMoms: amount };
    }
  }, [belopp, momssats, riktning]);

  return (
    <CalculatorLayout title="Momskalkylator 2026">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div>
          <InputField
            label={riktning === "add" ? "Belopp exkl. moms" : "Belopp inkl. moms"}
            value={belopp}
            onChange={setBelopp}
          />
          <SelectField
            label="Momssats"
            value={momssats}
            onChange={setMomssats}
            options={momsOptions}
          />
          <SelectField
            label="Riktning"
            value={riktning}
            onChange={setRiktning}
            options={riktningOptions}
          />
        </div>
        <div className="space-y-4">
          <ResultCard
            label="Belopp exkl. moms"
            value={formatKr(result.exklMoms)}
          />
          <ResultCard
            label={`Moms (${momssats}%)`}
            value={formatKr(result.moms)}
          />
          <ResultCard
            label="Belopp inkl. moms"
            value={formatKr(result.inklMoms)}
            highlight
          />
        </div>
      </div>

      <BreakdownTable
        title="Sammanställning"
        rows={[
          { label: "Belopp exkl. moms", value: formatKr(result.exklMoms) },
          { label: `Moms (${momssats}%)`, value: formatKr(result.moms) },
          { label: "Belopp inkl. moms", value: formatKr(result.inklMoms), bold: true },
        ]}
      />

      <FAQSection
        items={[
          {
            question: "Hur räknar man ut moms?",
            answer:
              "För att lägga till 25% moms multiplicerar du beloppet med 1,25. För att räkna ut momsen i ett pris med 25% moms delar du priset med 1,25 för att få priset exklusive moms, och subtraherar sedan från totalen.",
          },
          {
            question: "Vilka momssatser finns i Sverige?",
            answer:
              "Sverige har tre momssatser: 25% (standardmoms som gäller de flesta varor och tjänster), 12% (livsmedel, restaurang- och hotellverksamhet) och 6% (böcker, tidningar, kollektivtrafik, konserter och biografer).",
          },
          {
            question: "Vad betyder exklusive och inklusive moms?",
            answer:
              "Exklusive moms (exkl. moms) betyder priset utan moms — det pris som säljaren får. Inklusive moms (inkl. moms) är det totala priset med moms inkluderat — det pris som köparen betalar. Privatpersoner betalar alltid priset inklusive moms.",
          },
        ]}
      />

      <section className="mt-10 prose prose-gray max-w-none">
        <h2 className="text-2xl font-bold text-primary">Så fungerar moms i Sverige</h2>
        <p>
          Moms (mervärdesskatt) är en skatt som läggs på varor och tjänster i Sverige.
          Momsen betalas i slutändan av konsumenten men redovisas och betalas in till
          Skatteverket av företagen. Sverige har tre olika momssatser beroende på vilken
          typ av vara eller tjänst det gäller.
        </p>
        <p>
          Den vanligaste momssatsen är 25% och gäller för de flesta varor och tjänster.
          Den reducerade satsen på 12% gäller bland annat för livsmedel,
          restaurangverksamhet och hotellövernattningar. Den lägsta satsen på 6% gäller
          för böcker, tidningar, kollektivtrafik och kulturella evenemang som konserter
          och biografbesök.
        </p>
        <p>
          Som företagare är det viktigt att fakturera rätt momssats och redovisa momsen
          korrekt till Skatteverket. Företag som är momsregistrerade kan dra av den moms
          de betalar på sina inköp (ingående moms) mot den moms de tar ut av sina kunder
          (utgående moms). Skillnaden betalas in till eller återfås från Skatteverket.
        </p>
        <p>
          Vår momskalkylator hjälper dig att snabbt räkna ut moms oavsett om du vill
          lägga till moms på ett belopp eller ta reda på hur mycket moms som ingår i ett
          pris. Välj momssats och riktning, ange beloppet och få svaret direkt.
        </p>
      </section>
    </CalculatorLayout>
  );
}
