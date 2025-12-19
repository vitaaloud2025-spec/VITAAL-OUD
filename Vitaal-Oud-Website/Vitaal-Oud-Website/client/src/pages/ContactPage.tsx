import { Navbar } from "@/components/Navbar";
import { Contact } from "@/components/Contact";
import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export default function ContactPage() {
  useEffect(() => {
    // Event snippet for Contactmoment conversion page
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {'send_to': 'AW-17784354090/yPwHCJ7g_swbEKrqnqBC'});
    }
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-black selection:text-white">
      <Navbar />
      <main className="pt-24">
        <Contact />
      </main>
    </div>
  );
}
