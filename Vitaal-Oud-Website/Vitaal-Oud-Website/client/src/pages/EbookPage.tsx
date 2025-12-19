import { Navbar } from "@/components/Navbar";
import { EbookSection } from "@/components/EbookSection";

export default function EbookPage() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-black selection:text-white">
      <Navbar />
      <main className="pt-24">
        <EbookSection />
      </main>
    </div>
  );
}
