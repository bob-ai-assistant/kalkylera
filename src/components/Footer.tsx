import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-16">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-3">Kalkylera.se</h3>
            <p className="text-sm text-gray-300">
              Gratis kalkylatorer för din privatekonomi och ditt företagande.
              Alla beräkningar baseras på aktuella skatteregler för 2026.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-3">Kalkylatorer</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/skatt-enskild-firma" className="hover:underline">
                  Skatt enskild firma
                </Link>
              </li>
              <li>
                <Link href="/lon-efter-skatt" className="hover:underline">
                  Lön efter skatt
                </Link>
              </li>
              <li>
                <Link href="/moms" className="hover:underline">
                  Momskalkylator
                </Link>
              </li>
              <li>
                <Link href="/rot-avdrag" className="hover:underline">
                  ROT-avdrag
                </Link>
              </li>
              <li>
                <Link href="/arbetsgivaravgifter" className="hover:underline">
                  Arbetsgivaravgifter
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-3">Information</h3>
            <p className="text-sm text-gray-300">
              Kalkylatorerna ger uppskattningar baserade på allmänna
              skatteregler. För exakt rådgivning, kontakta Skatteverket eller en
              auktoriserad revisor.
            </p>
          </div>
        </div>
        <div className="border-t border-white/20 mt-8 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Kalkylera.se — Alla beräkningar är
          uppskattningar.
        </div>
      </div>
    </footer>
  );
}
