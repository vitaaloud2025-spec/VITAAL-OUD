import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, Instagram, Linkedin } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-black text-white relative overflow-hidden min-h-[80vh] flex items-center">
      {/* Abstract background shapes - Hidden on mobile for performance */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block absolute top-0 right-0 w-[600px] h-[600px] bg-white rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2 pointer-events-none opacity-10" 
      />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 pt-24 md:pt-32">
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-heading font-bold mb-6 leading-[0.9] tracking-tight"
          >
            START JE REIS
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-neutral-400 font-light max-w-lg mx-auto"
          >
            Kies voor gezondheid, geluk en vitaliteit. Samen werken we aan een energiek en krachtig lichaam.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* WhatsApp Card - Primary Action */}
          <motion.a
            href="https://wa.me/31657332683"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-[#25D366] text-white p-10 flex flex-col items-center justify-center text-center group cursor-pointer border border-[#25D366] hover:shadow-[0_0_50px_rgba(37,211,102,0.4)] transition-all duration-500 rounded-3xl hover:scale-[1.02]"
          >
            <div className="w-20 h-20 rounded-full bg-white text-[#25D366] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
              <MessageCircle size={36} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-heading font-bold mb-2">WhatsApp</h3>
            <p className="text-white/90 mb-8 font-light">Direct en persoonlijk contact</p>
            <span className="text-xs uppercase tracking-[0.2em] border-b border-white pb-1 font-bold">Stuur Bericht</span>
          </motion.a>

          {/* Info Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.3, delay: 0.1, ease: "easeOut" }}
            className="grid gap-4"
          >
            <a href="mailto:vitaaloud2025@gmail.com" className="bg-neutral-900 p-6 flex items-center gap-6 border border-neutral-800 hover:border-neutral-600 hover:bg-neutral-800 transition-all group rounded-2xl">
              <Mail className="text-neutral-400 group-hover:text-white transition-colors" size={24} />
              <div>
                <div className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Email</div>
                <div className="text-lg font-medium">vitaaloud2025@gmail.com</div>
              </div>
            </a>

            <a href="tel:0657332683" className="bg-neutral-900 p-6 flex items-center gap-6 border border-neutral-800 hover:border-neutral-600 hover:bg-neutral-800 transition-all group rounded-2xl">
              <Phone className="text-neutral-400 group-hover:text-white transition-colors" size={24} />
              <div>
                <div className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Telefoon</div>
                <div className="text-lg font-medium">06 5733 2683</div>
              </div>
            </a>

            <a href="https://www.instagram.com/vitaaloud/" target="_blank" rel="noopener noreferrer" className="bg-neutral-900 p-6 flex items-center gap-6 border border-neutral-800 hover:border-neutral-600 hover:bg-neutral-800 transition-all group rounded-2xl">
              <Instagram className="text-neutral-400 group-hover:text-white transition-colors" size={24} />
              <div>
                <div className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Instagram</div>
                <div className="text-lg font-medium">@VitaalOud</div>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/joep-bartels-40a5942a5/" target="_blank" rel="noopener noreferrer" className="bg-neutral-900 p-6 flex items-center gap-6 border border-neutral-800 hover:border-neutral-600 hover:bg-neutral-800 transition-all group rounded-2xl">
              <Linkedin className="text-neutral-400 group-hover:text-white transition-colors" size={24} />
              <div>
                <div className="text-xs uppercase tracking-widest text-neutral-500 mb-1">LinkedIn</div>
                <div className="text-lg font-medium">Joep Bartels</div>
              </div>
            </a>
          </motion.div>
        </div>

        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-center items-center gap-6 text-neutral-500 text-xs uppercase tracking-widest">
          <a href="https://www.instagram.com/vitaaloud/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
            <Instagram size={16} />
            @VitaalOud
          </a>
          <a href="https://www.linkedin.com/in/joep-bartels-40a5942a5/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
            <Linkedin size={16} />
            Joep Bartels
          </a>
          <span>KVK: 97201588</span>
        </div>
      </div>
    </section>
  );
}
