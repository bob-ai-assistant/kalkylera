import Header from "./Header";
import Footer from "./Footer";

interface CalculatorLayoutProps {
  children: React.ReactNode;
  title: string;
  updatedDate?: string;
}

export default function CalculatorLayout({
  children,
  title,
  updatedDate = "mars 2026",
}: CalculatorLayoutProps) {
  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-primary mb-2">{title}</h1>
        <p className="text-sm text-gray-500 mb-8">
          Senast uppdaterad: {updatedDate}
        </p>
        {children}
      </main>
      <Footer />
    </>
  );
}
