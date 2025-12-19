import { motion } from "framer-motion";
import { Download, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EbookSection() {
  return (
    <section id="ebook" className="py-24 bg-black text-white relative overflow-hidden border-t border-white/10">
      {/* Green Glow Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 md:order-1">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-950/50 rounded-full text-xs font-bold uppercase tracking-widest text-emerald-100 border border-emerald-900/50">
                <BookOpen size={14} className="text-emerald-400" />
                Gratis Download
              </div>
              
              <h2 className="text-4xl md:text-6xl font-heading font-bold leading-tight">
                Gratis e-book: Vitaal Oud
              </h2>
              
              <p className="text-lg text-neutral-400 font-light leading-relaxed max-w-md">
                In dit e-book deel ik de basisprincipes om op latere leeftijd sterk, gezond en energiek te blijven.
                Praktische tips over beweging, voeding en herstel, zonder ingewikkelde theorie.
              </p>

              <Button 
                onClick={() => window.open("/E-Book_Vitaal_Oud.pdf", "_blank")}
                className="bg-white text-black hover:bg-emerald-50 rounded-full px-8 h-14 text-sm font-bold uppercase tracking-widest transition-all hover:scale-105 flex items-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(16,185,129,0.2)]"
              >
                <Download size={18} />
                Download het e-book
              </Button>
            </motion.div>
          </div>

          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-[300px] md:w-[400px] aspect-[3/4] bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-800 overflow-hidden group"
            >
              {/* Mockup of E-book Cover */}
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 to-black flex flex-col items-center justify-center p-8 text-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-950/20 to-transparent opacity-50" />
                <div className="text-white/5 text-[100px] font-serif absolute top-4 right-4 leading-none">"</div>
                <h3 className="text-3xl font-heading font-bold mb-2 text-white relative z-10 tracking-tight">VITAAL OUD</h3>
                <p className="text-sm uppercase tracking-[0.3em] text-emerald-500 mb-8 relative z-10 font-medium">E-book</p>
                <div className="w-16 h-0.5 bg-emerald-500 mb-8 relative z-10" />
                <p className="text-neutral-400 text-xs max-w-[200px] leading-relaxed relative z-10 font-light">
                  Jouw gids naar een energiek en sterk leven, ongeacht je leeftijd.
                </p>
              </div>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
