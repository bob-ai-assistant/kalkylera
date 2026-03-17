import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const calculators = [
  {
    title: "Skatt enskild firma",
    description:
      "Beräkna hur mycket skatt du betalar i din enskilda firma. Se egenavgifter, kommunalskatt och statlig skatt.",
    href: "/skatt-enskild-firma",
    icon: "📊",
  },
  {
    title: "Lön efter skatt",
    description:
      "Räkna ut din nettolön. Se hur mycket som blir kvar efter skatt, med jobbskatteavdrag.",
    href: "/lon-efter-skatt",
    icon: "💰",
  },
  {
    title: "Momskalkylator",
    description:
      "Räkna ut moms enkelt. Lägg till eller räkna ut moms med 25%, 12% eller 6% momssats.",
    href: "/moms",
    icon: "🧾",
  },
  {
    title: "ROT-avdrag",
    description:
      "Räkna ut hur mycket du sparar med ROT-avdrag. Se maxbelopp och faktiskt avdrag.",
    href: "/rot-avdrag",
    icon: "🏠",
  },
  {
    title: "Arbetsgivaravgifter",
    description:
      "Beräkna arbetsgivaravgifter för dina anställda. Se total kostnad per månad och år.",
    href: "/arbetsgivaravgifter",
    icon: "👥",
  },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-primary text-white py-16 sm:py-24">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Smarta kalkylatorer för din ekonomi
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 max-w-2xl mx-auto">
              Gratis verktyg för att beräkna skatt, moms, lön och avdrag.
              Uppdaterade med 2026 års skatteregler.
            </p>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 -mt-10 pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {calculators.map((calc) => (
              <Link
                key={calc.href}
                href={calc.href}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-accent transition-all group"
              >
                <div className="text-3xl mb-3">{calc.icon}</div>
                <h2 className="text-xl font-bold text-primary group-hover:text-accent transition-colors mb-2">
                  {calc.title}
                </h2>
                <p className="text-gray-600 text-sm">{calc.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
