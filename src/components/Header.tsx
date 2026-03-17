import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-primary text-white">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Kalkylera.se
        </Link>
        <nav className="hidden sm:flex gap-6 text-sm">
          <Link href="/skatt-enskild-firma" className="hover:underline">
            Enskild firma
          </Link>
          <Link href="/lon-efter-skatt" className="hover:underline">
            Lön efter skatt
          </Link>
          <Link href="/moms" className="hover:underline">
            Moms
          </Link>
          <Link href="/rot-avdrag" className="hover:underline">
            ROT-avdrag
          </Link>
          <Link href="/arbetsgivaravgifter" className="hover:underline">
            Arbetsgivaravgifter
          </Link>
        </nav>
      </div>
    </header>
  );
}
