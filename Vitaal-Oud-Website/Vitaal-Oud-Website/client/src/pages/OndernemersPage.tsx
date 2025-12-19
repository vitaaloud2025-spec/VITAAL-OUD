import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function OndernemersPage() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-black selection:text-white">
      <Navbar />
      <main>
        <section className="py-32 bg-white relative overflow-hidden min-h-screen">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-6xl font-heading font-bold mb-6"
              >
                Voor coaches en zorgondernemers
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-neutral-500 font-light"
              >
                Je wilt je focussen op je cliënten, niet op techniek en rommelige processen.
                Ik help je met een duidelijke website, eenvoudige apps en systemen die je bedrijf overzichtelijk maken.
              </motion.p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-neutral-50 p-10 rounded-3xl border border-neutral-100"
              >
                <h3 className="text-2xl font-heading font-bold mb-6">Dit kan ik voor je bouwen</h3>
                <ul className="space-y-4 mb-8">
                  {[
                    "Eerst een gratis concept app/website",
                    "Website of landingspagina voor jouw coachingbedrijf",
                    "Eenvoudige webapp voor intakes, voortgang of klantdossiers",
                    "Systemen voor afspraken, betalingen en facturatie",
                    "Automatische mails en formulieren voor nieuwe klanten",
                    "Overzichtelijke dashboards zodat je bedrijf rust geeft",
                    "AI-vriendelijke structuur zodat jouw bedrijf beter vindbaar is",
                    "Beveiligde opslag van klantgegevens (AVG-proof)",
                    "Integraties met je huidige tools zodat je nóg minder tijd kwijt bent"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-white border border-neutral-200 text-black flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="text-neutral-700">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mb-8 pt-6 border-t border-neutral-200">
                  <h4 className="text-xl font-bold mb-4">Investering</h4>
                  <ul className="space-y-3 text-sm">
                    <li className="flex justify-between items-start">
                      <span className="text-neutral-600">Simpele website (geen betalings/boekingssysteem)</span>
                      <span className="font-bold text-black whitespace-nowrap">€250</span>
                    </li>
                    <li className="flex justify-between items-start">
                      <span className="text-neutral-600">Complexe website met integraties</span>
                      <span className="font-bold text-black whitespace-nowrap">€500</span>
                    </li>
                    <li className="flex justify-between items-start">
                      <span className="text-neutral-600">Eenvoudige check-in app</span>
                      <span className="font-bold text-black whitespace-nowrap">€500</span>
                    </li>
                    <li className="flex justify-between items-start">
                      <span className="text-neutral-600">Overige procesoptimalisatie tools</span>
                      <span className="font-bold text-black whitespace-nowrap">vanaf €250</span>
                    </li>
                  </ul>

                  <h4 className="text-xl font-bold mt-6 mb-4">Hosting & Onderhoud</h4>
                  <ul className="space-y-3 text-sm">
                    <li className="flex justify-between items-start">
                      <span className="text-neutral-600">Hosting website (incl. 5 aanpassingen/maand)</span>
                      <span className="font-bold text-black whitespace-nowrap">€15 p/m</span>
                    </li>
                    <li className="flex justify-between items-start">
                      <span className="text-neutral-600">Hosting check-in app (incl. 5 aanpassingen/maand)</span>
                      <span className="font-bold text-black whitespace-nowrap">€20 p/m</span>
                    </li>
                  </ul>
                  
                  <p className="text-neutral-400 text-xs mt-4 italic">
                    Prijzen zijn inclusief BTW en afhankelijk van specifieke wensen.
                  </p>
                </div>

                <Button 
                  variant="outline"
                  className="w-full border-black text-black hover:bg-black hover:text-white h-12 rounded-full font-bold transition-all"
                  onClick={() => window.open("https://wa.me/31657332683", "_blank")}
                >
                  Vraag een gratis concept aan
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white p-10 rounded-3xl border border-neutral-100 shadow-lg relative"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-emerald-700"></div>
                <h3 className="text-2xl font-heading font-bold mb-6">Voorbeeld uit de praktijk</h3>
                
                <div className="space-y-6 text-neutral-600 leading-relaxed">
                  <p>
                    Stephan de Graaff kwam bij me omdat hij voelde dat zijn online uitstraling niet liet zien wie hij werkelijk is. Hij had geen duidelijke plek waar zijn visie, persoonlijkheid en aanbod samenkwamen. Klanten zagen niet meteen wat hij deed en hij werd minder gevonden dan hij zou willen.
                  </p>
                  <p>
                    We zijn samen gaan kijken wat hij belangrijk vindt. Op basis daarvan heb ik een website gebouwd die rustig voelt, past bij zijn stijl en meteen laat zien waar hij voor staat. Zijn aanbod is duidelijk, klanten kunnen eenvoudiger contact opnemen en de site is zo ingericht dat Google en AI-systemen hem beter begrijpen en sneller tonen aan de juiste mensen.
                  </p>
                  <p className="font-medium text-black">
                    Bekijk zijn website die ik voor hem maakte: <a href="https://voxlupi.nl/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline">https://voxlupi.nl/</a>
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
