import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-black selection:text-white">
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  );
}
