import { Navbar } from "@/components/Navbar";
import { Reviews } from "@/components/Reviews";

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-black selection:text-white">
      <Navbar />
      <main>
        <Reviews />
      </main>
    </div>
  );
}
