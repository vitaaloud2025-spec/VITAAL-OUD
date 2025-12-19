import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Services() {
  return (
    <>
      {/* Coaching Section */}
      <section id="coaching" className="py-32 bg-neutral-50 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-heading font-bold mb-6"
            >
              Kies voor een vitaal leven
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-neutral-500 font-light"
            >
              Je wilt je fitter, sterker en energieker voelen, maar mist structuur en een duidelijk plan.
              Met mijn coaching bouw je stap voor stap aan een leefstijl die je volhoudt.
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-neutral-100"
            >
              <h3 className="text-2xl font-heading font-bold mb-4">Online Coaching – 3 maanden</h3>
              <p className="text-neutral-600 mb-8 leading-relaxed">
                In 3 maanden geef ik je alle tools om de rest van je leven gezond en vitaal te leven.
                Je krijgt duidelijke opdrachten, een persoonlijk schema en wekelijkse online check-ins.
              </p>
              
              <ul className="space-y-3 mb-8">
                {[
                  "Hormonen meer in balans",
                  "Meer energie en mentaal welzijn",
                  "Een sterker lichaam en betere conditie",
                  "Meer zelfvertrouwen in je lijf",
                  "Zichtbare vooruitgang binnen enkele weken"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className="text-neutral-700">{item}</span>
                  </li>
                ))}
              </ul>

              <h4 className="font-bold mb-4 text-lg">Hoe het traject werkt</h4>
              <ol className="space-y-3 list-decimal list-inside text-neutral-600 mb-8 marker:font-bold marker:text-black">
                <li><strong className="text-black">Intake:</strong> we bespreken je situatie, doelen en uitdagingen.</li>
                <li><strong className="text-black">Plan:</strong> je krijgt een persoonlijk vitaliteitsplan.</li>
                <li><strong className="text-black">Wekelijkse check-in:</strong> via chat of call sturen we bij waar nodig.</li>
                <li><strong className="text-black">Evaluatie:</strong> aan het eind bekijken we je resultaten en vervolgstappen.</li>
              </ol>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-black text-white p-10 rounded-3xl shadow-xl flex flex-col justify-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-900/20 rounded-full blur-[80px] pointer-events-none" />
              
              <div className="relative z-10">
                <p className="text-neutral-400 text-sm font-bold uppercase tracking-widest mb-2">Investering</p>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-6xl font-heading font-bold">€400</span>
                  <span className="text-neutral-400">/ 3 maanden</span>
                </div>
                <p className="text-neutral-400 mb-8 text-sm">Inclusief persoonlijk schema en wekelijkse check-ins.</p>
                
                <Button 
                  className="w-full bg-white text-black hover:bg-emerald-50 h-14 rounded-full font-bold text-base mb-6 transition-all hover:scale-[1.02]"
                  onClick={() => window.open("https://wa.me/31657332683", "_blank")}
                >
                  Plan een gratis kennismaking
                </Button>
                
                <p className="text-neutral-500 text-sm text-center leading-relaxed">
                  Tijdens de kennismaking kijken we of dit traject bij je past. Geen verplichtingen.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ondernemers Section */}
      <section id="ondernemers" className="py-32 bg-white relative overflow-hidden border-t border-neutral-100">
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
                  "Website of landingspagina voor jouw coachingpraktijk",
                  "Eenvoudige webapp voor intakes, voortgang of klantdossiers",
                  "Systemen voor afspraken, betalingen en facturatie",
                  "Automatische mails en formulieren voor nieuwe klanten",
                  "Overzichtelijke dashboards zodat je bedrijf rust geeft"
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
                <p className="text-xl font-bold mb-2">Projecten vanaf €250</p>
                <p className="text-neutral-500 text-sm">
                  De exacte prijs hangt af van jouw wensen. We maken vooraf een helder voorstel.
                </p>
              </div>

              <Button 
                variant="outline"
                className="w-full border-black text-black hover:bg-black hover:text-white h-12 rounded-full font-bold transition-all"
                onClick={() => window.open("https://wa.me/31657332683", "_blank")}
              >
                Vraag een vrijblijvend voorstel aan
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
                  Een coach had haar afspraken, notities en betalingen verspreid over WhatsApp, papieren
                  schriften en verschillende apps. Ze raakte overzicht kwijt en verloor tijd.
                </p>
                <p>
                  Ik heb voor haar een simpele website gemaakt met een intakeformulier, gekoppeld aan een
                  afspraken- en betalingssysteem. Nu komen alle aanvragen op één plek binnen en bespaart
                  ze meerdere uren per week.
                </p>
                <p className="font-medium text-black">
                  Dit soort oplossingen kunnen we ook voor jouw praktijk opzetten afgestemd op hoe jij werkt.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
