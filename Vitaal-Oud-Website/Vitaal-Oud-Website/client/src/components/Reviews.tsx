import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function Reviews() {
  const reviews = [
    {
      name: "Stephan de Graaff",
      text: "Onlangs nam Joep Bartels contact met mij op om een website voor mij te bouwen, vorm te geven en online te zetten. En wat een resultaat heeft hij neergezet. Snelle service, kwaliteit, duidelijke communicatie en ook hield hij rekening met mijn visie en wensen. Door Joep kunnen potentiele klanten mij nu sneller vinden, zien wat ik voor aanbod heb en kunnen ze direct contact opnemen. Hij heeft de website zo vorm gegeven dat mijn persoonlijkheid, brand-colours, aanbod en visie goed tot zijn recht zijn gekomen. Ik zou Joep aan iedereen aanbevelen. Topper!",
      role: "Klant"
    }
  ];

  return (
    <section id="reviews" className="py-32 bg-background border-b border-border/40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 uppercase tracking-tight">Ervaringen</h2>
          <p className="text-neutral-500 max-w-2xl mx-auto mb-8">
            Ontdek hoe anderen de samenwerking hebben ervaren.
          </p>
          <div className="w-24 h-[1px] bg-black mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="h-full"
              >
                <div className="bg-secondary p-10 h-full flex flex-col justify-between min-h-[300px] relative group hover:bg-primary hover:text-white transition-colors duration-500 rounded-3xl">
                  <Quote className="w-10 h-10 mb-6 opacity-20 group-hover:opacity-40" />
                  <p className="text-lg leading-relaxed mb-8 font-light italic whitespace-pre-line">"{review.text}"</p>
                  
                  <div>
                    <div className="font-serif text-xl uppercase tracking-wide mb-1">{review.name}</div>
                    <div className="text-xs opacity-60 uppercase tracking-widest">{review.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
