"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/CalculatorLayout";
import InputField from "@/components/InputField";
import ResultCard from "@/components/ResultCard";
import BreakdownTable from "@/components/BreakdownTable";
import FAQSection from "@/components/FAQSection";
import { formatKr, parseNumber } from "@/lib/format";

export default function RotAvdragCalculator() {
  const [arbetskostnad, setArbetskostnad] = useState("100000");
  const [antalPersoner, setAntalPersoner] = useState("1");
  const [redanUtnyttjat, setRedanUtnyttjat] = useState("0");

  const result = useMemo(() => {
    const kostnad = parseNumber(arbetskostnad);
    const personer = Math.max(1, Math.min(4, parseInt(antalPersoner) || 1));
    const redan = parseNumber(redanUtnyttjat);

    const maxPerPerson = 50000;
    const rotProcent = 0.3;

    const beraknatAvdrag = kostnad * rotProcent;
    const tillgangligtPerPerson = Math.max(maxPerPerson - redan, 0);
    const totalTillgangligt = tillgangligtPerPerson * personer;
    const faktisktAvdrag = Math.min(beraknatAvdrag, totalTillgangligt);
    const duBetalar = kostnad - faktisktAvdrag;

    return {
      beraknatAvdrag,
      tillgangligtPerPerson,
      totalTillgangligt,
      faktisktAvdrag,
      duBetalar,
      kostnad,
      personer,
    };
  }, [arbetskostnad, antalPersoner, redanUtnyttjat]);

  return (
    <CalculatorLayout title="ROT-avdrag kalkylator 2026">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div>
          <InputField
            label="Total arbetskostnad inkl. moms"
            value={arbetskostnad}
            onChange={setArbetskostnad}
          />
          <InputField
            label="Antal personer i hushållet"
            value={antalPersoner}
            onChange={setAntalPersoner}
            suffix="st"
            helpText="1–4 personer som kan göra avdrag"
          />
          <InputField
            label="Redan utnyttjat ROT-avdrag i år"
            value={redanUtnyttjat}
            onChange={setRedanUtnyttjat}
            helpText="Per person"
          />
        </div>
        <div className="space-y-4">
          <ResultCard
            label="Du betalar"
            value={formatKr(result.duBetalar)}
            highlight
            subtext={`istället för ${formatKr(result.kostnad)}`}
          />
          <ResultCard
            label="Din besparing med ROT-avdrag"
            value={formatKr(result.faktisktAvdrag)}
            subtext={`30% av arbetskostnaden`}
          />
        </div>
      </div>

      <BreakdownTable
        title="Beräkning"
        rows={[
          { label: "Arbetskostnad inkl. moms", value: formatKr(result.kostnad) },
          { label: "Beräknat avdrag (30%)", value: formatKr(result.beraknatAvdrag) },
          {
            label: `Tillgängligt avdrag (${result.personer} pers × ${formatKr(result.tillgangligtPerPerson)})`,
            value: formatKr(result.totalTillgangligt),
            indent: true,
          },
          { label: "Faktiskt ROT-avdrag", value: formatKr(result.faktisktAvdrag), bold: true },
          { label: "Du betalar", value: formatKr(result.duBetalar), bold: true },
        ]}
      />

      <FAQSection
        items={[
          {
            question: "Hur mycket är ROT-avdraget 2026?",
            answer:
              "ROT-avdraget ger dig 30% skattereduktion på arbetskostnaden inklusive moms. Maxbeloppet per person och år är 50 000 kr. Om flera personer i hushållet har skatt att betala kan varje person utnyttja sitt eget maxbelopp.",
          },
          {
            question: "Vilka arbeten ger rätt till ROT-avdrag?",
            answer:
              "ROT-avdrag gäller för reparation, underhåll samt om- och tillbyggnad av din bostad. Vanliga exempel är renovering av badrum och kök, målning, takarbeten, fasadarbeten, VVS, el och golvläggning. Avdraget gäller bara arbetskostnaden, inte material.",
          },
          {
            question: "Delas ROT-avdraget mellan RUT och ROT?",
            answer:
              "ROT- och RUT-avdrag delar på ett gemensamt maxbelopp om 75 000 kr per person och år, varav max 50 000 kr får vara ROT. Det innebär att om du redan utnyttjat RUT-avdrag kan det påverka hur mycket ROT du kan få.",
          },
        ]}
      />

      <section className="mt-10 prose prose-gray max-w-none">
        <h2 className="text-2xl font-bold text-primary">Så fungerar ROT-avdraget</h2>
        <p>
          ROT-avdrag (Reparation, Ombyggnad, Tillbyggnad) är en skattereduktion som gör
          det billigare att anlita hantverkare för arbete på din bostad. Avdraget motsvarar
          30% av arbetskostnaden inklusive moms och dras direkt på fakturan — du betalar
          alltså bara 70% av arbetskostnaden och hantverkaren begär resterande 30% från
          Skatteverket.
        </p>
        <p>
          Maxbeloppet för ROT-avdrag är 50 000 kr per person och år. Om du bor med en
          partner som också betalar skatt kan ni utnyttja varsitt avdrag, vilket ger
          hushållet upp till 100 000 kr i avdrag totalt. Det gör att även större
          renoveringsprojekt kan bli väsentligt billigare.
        </p>
        <p>
          Tänk på att avdraget bara gäller arbetskostnad, inte material. Be alltid din
          hantverkare att specificera arbets- och materialkostnad separat på offerten.
          Dessutom måste arbetet utföras i en bostad som du äger och bor i (eller äger och
          har som fritidsbostad). Hyresrätter och nybyggnationer omfattas inte av ROT-avdraget.
        </p>
        <p>
          Vår kalkylator hjälper dig att snabbt beräkna hur mycket du kan spara. Ange din
          totala arbetskostnad, antalet personer i hushållet och eventuellt redan utnyttjat
          avdrag så ser du direkt vad du betalar efter avdrag.
        </p>
      </section>
    </CalculatorLayout>
  );
}
