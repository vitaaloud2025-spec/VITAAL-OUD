import { Navbar } from "@/components/Navbar";
import { About } from "@/components/About";
import { MissionBanner } from "@/components/MissionBanner";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-black selection:text-white">
      <Navbar />
      <main className="pt-24">
        <MissionBanner />
        <About />
      </main>
    </div>
  );
}
