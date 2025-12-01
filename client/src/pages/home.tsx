import Hero from "@/components/hero";
import About from "@/components/about";
import Benefits from "@/components/benefits";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="bg-background min-h-screen selection:bg-primary selection:text-background">
      <Hero />
      <About />
      <Benefits />
      <Footer />
    </main>
  );
}
