import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import joepImage from "@assets/image3_(11)_1764918139340.jpeg"; // Using existing image

export function About() {
  return (
    <section id="about" className="py-32 bg-white text-black relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-4xl md:text-6xl font-heading font-bold mb-16 text-center">Over mij</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group max-w-xs md:max-w-sm mx-auto"
          >
            {/* Offset Border */}
            <div className="absolute inset-0 border border-neutral-300 translate-x-4 translate-y-4 -z-10 rounded-[2rem]" />
            
            <div className="relative aspect-[4/5] w-full h-full overflow-hidden bg-neutral-100 rounded-[2rem]">
              <img 
                src={joepImage} 
                alt="Joep Bartels" 
                loading="lazy"
                className="w-full h-full object-cover transition-all duration-700"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-heading font-bold">Joep Bartels</h3>
            <p className="text-neutral-600 leading-relaxed text-lg font-light">
              Tijdens mijn opleiding tot hbo-verpleegkundige zag ik hoe sterk leefstijl het welzijn van vooral ouderen beïnvloedt. Met mijn ervaring in krachttraining en mijn kennis van voeding help ik mensen zich weer fitter en zekerder voelen.
            </p>
            <p className="text-neutral-600 leading-relaxed text-lg font-light">
              In de praktijk merkte ik dat veel zorgondernemers vastlopen op techniek. Daarom combineer ik mijn zorgachtergrond met mijn ervaring in websites, apps en systemen.
            </p>
            <p className="text-neutral-600 leading-relaxed text-lg font-light">
              Mijn aanpak is eenvoudig en persoonlijk. Ik laat zien dat een gezonde leefstijl en een professioneel bedrijf allebei binnen bereik liggen met de juiste begeleiding.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
