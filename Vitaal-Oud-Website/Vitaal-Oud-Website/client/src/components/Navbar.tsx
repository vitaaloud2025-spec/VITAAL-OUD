import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import logoImage from "@assets/Logo_vitaal_oud-removebg-preview_1764918233547.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Over mij", href: "/over-mij" },
    { name: "Coaching", href: "/coaching" },
    { name: "Voor ondernemers", href: "/ondernemers" },
    { name: "E-Book", href: "/ebook" },
    { name: "Ervaringen", href: "/ervaringen" },
    { name: "Contact", href: "/contact" },
  ];

  const isHome = location === "/";
  const isTransparent = isHome && !scrolled;

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <nav
      className={cn(
        "main-nav fixed top-0 left-0 right-0 z-[100] transition-all duration-300",
        // Base background logic
        isOpen 
          ? "bg-transparent" 
          : (isTransparent
              ? "bg-transparent"
              : "bg-white border-b border-neutral-100" // Solid white for better visibility
            ),
        // Consistent padding logic
        isTransparent ? "py-6" : "py-4"
      )}
    >
      <div className="w-full px-4 md:px-8 lg:px-12 flex items-center justify-between">
        <Link href="/">
          <div className={cn(
            "logo cursor-pointer relative z-[100] block",
            isOpen && "hidden md:block" // Hide on mobile when menu is open, show on desktop always
          )}>
            <img 
              src={logoImage} 
              loading="lazy"
              alt="Vitaal Oud Logo" 
              className={cn(
                "h-16 md:h-20 w-auto transition-all duration-300",
                isTransparent ? "invert brightness-200" : "invert-0"
              )} 
            />
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              <div
                className={cn(
                  "text-sm font-medium transition-all hover:opacity-70 cursor-pointer whitespace-nowrap",
                  isTransparent ? "text-white" : "text-black",
                  location === link.href && "font-bold"
                )}
              >
                {link.name}
              </div>
            </Link>
          ))}
          <Button 
            onClick={() => window.open("/E-Book_Vitaal_Oud.pdf", "_blank")}
            className={cn(
              "rounded-full px-6 h-10 text-sm font-bold transition-transform hover:scale-105 flex items-center gap-2",
              isTransparent
                ? "bg-white text-black hover:bg-white/90"
                : "bg-black text-white hover:bg-black/90"
            )}
          >
            <Download size={14} />
            Download E-book
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={cn(
            "nav-toggle md:hidden p-2 relative z-[100] transition-colors ml-auto",
            isTransparent && !isOpen ? "text-white" : "text-black",
            isOpen && "is-open"
          )}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Menu openen"
          data-nav-toggle
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={cn(
              "nav-links is-open fixed inset-0 bg-white z-[90] flex flex-col justify-center px-8 pt-24 pb-10 overflow-y-auto",
              isOpen && "is-open"
            )}
            data-nav-menu
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href}>
                  <a
                    onClick={() => {
                      setIsOpen(false);
                      // Scroll will be handled by ScrollToTop component listening to location change
                    }}
                    className="text-left text-4xl font-heading font-bold text-black hover:text-neutral-500 transition-colors cursor-pointer block"
                  >
                    {link.name}
                  </a>
                </Link>
              ))}
              <div className="h-[1px] bg-neutral-100 w-full my-4"></div>
              <Button 
                onClick={() => window.open("/E-Book_Vitaal_Oud.pdf", "_blank")}
                className="w-full bg-black text-white rounded-full py-8 text-lg font-heading font-bold hover:bg-neutral-800 flex items-center justify-center gap-3"
              >
                <Download size={20} />
                Download E-book
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
