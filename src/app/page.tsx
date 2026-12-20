import { Care } from "@/components/site/care";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Packages } from "@/components/site/packages";
import { PainPoints } from "@/components/site/pain-points";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <PainPoints />
        <Care />
        <Packages />
      </main>
      <Footer />
    </div>
  );
}
