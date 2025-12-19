import { motion } from "framer-motion";

export function MissionBanner() {
  return (
    <section className="py-24 bg-white text-black border-b border-neutral-100 relative z-30">
      <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          <p className="text-2xl md:text-4xl font-heading font-medium leading-tight md:leading-snug text-neutral-800">
            "Ik help mensen aan een sterke, gezonde leefstijl en ondersteun coaches en zorgondernemers met websites en systemen die tijd besparen."
          </p>
          
          <div className="mt-8 flex justify-center">
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
