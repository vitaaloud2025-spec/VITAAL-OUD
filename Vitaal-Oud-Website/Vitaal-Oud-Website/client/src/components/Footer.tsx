import { Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white text-black py-8 border-t border-black/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <div className="text-4xl font-heading font-bold uppercase tracking-widest mb-4">Vitaal Oud</div>
            <div className="flex flex-col gap-2 text-neutral-500 text-xs uppercase tracking-[0.2em]">
              <p>© {new Date().getFullYear()} Vitaal Oud. All rights reserved.</p>
              <p className="text-black/60 font-medium">KVK: 97201588</p>
            </div>
          </div>
          
          <div className="flex gap-8">
            <a href="https://www.instagram.com/vitaaloud/" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-black transition-colors">
              <Instagram size={24} strokeWidth={1.5} />
            </a>
            {/* Placeholders for other socials if needed */}
          </div>
        </div>
      </div>
    </footer>
  );
}
