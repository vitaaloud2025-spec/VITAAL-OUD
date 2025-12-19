import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { useRef, useEffect, useState } from "react";
import heroVideo from "@assets/generated_videos/young_man_running_in_forest_from_behind,_optimized.mp4"; 
import heroImage from "@assets/generated_images/man_jogging_in_forest_at_sunrise_from_behind.png";

export function Hero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // We removed the mobile check logic to allow video on all devices as requested
    // But we keep the state to not break existing logic structure immediately, though we will set it to false
    setIsMobile(false);
  }, []);

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const [_, setLocation] = useLocation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    // If mobile, we use image, so set loaded immediately if image is cached or loads fast
    if (isMobile) {
      // We rely on img onLoad, but just in case
      const img = new Image();
      img.src = heroImage;
      if (img.complete) setIsVideoLoaded(true);
      return; 
    }

    const videoElement = videoRef.current;
    if (videoElement) {
      // Ensure it's muted for mobile autoplay policies
      videoElement.muted = true;
      videoElement.defaultMuted = true;
      videoElement.playsInline = true;
      videoElement.loop = true;
      videoElement.autoplay = true;

      // Set attributes directly - critical for mobile
      videoElement.setAttribute("muted", "");
      videoElement.setAttribute("autoplay", "");
      videoElement.setAttribute("loop", "");
      videoElement.setAttribute("playsinline", "");
      videoElement.setAttribute("webkit-playsinline", ""); // Old iOS support
      
      const tryPlay = () => {
        const playPromise = videoElement.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
             console.log("Autoplay blocked/failed, waiting for interaction:", err);
          });
        }
      };

      videoElement.addEventListener("loadeddata", () => {
        setIsVideoLoaded(true);
        tryPlay();
      });

      // Also try play immediately in case it's already loaded or cached
      if (videoElement.readyState >= 3) {
        setIsVideoLoaded(true);
        tryPlay();
      } else {
        tryPlay();
      }

      // Retry on interaction (especially for mobile)
      const events = ["click", "touchstart", "touchend", "scroll"];
      const handleInteraction = () => {
        tryPlay();
      };

      events.forEach((evt) => {
        window.addEventListener(evt, handleInteraction, { once: true });
        // Also attach to document body for better catch
        document.body.addEventListener(evt, handleInteraction, { once: true });
      });

      return () => {
        events.forEach((evt) => {
          window.removeEventListener(evt, handleInteraction);
          document.body.removeEventListener(evt, handleInteraction);
        });
      };
    }
  }, [isMobile]);

  const scrollToContact = () => {
    window.open("https://wa.me/31657332683", "_blank");
  };

  return (
    <section id="home" className="hero-video relative h-screen w-full overflow-hidden bg-black text-white">
      
      {/* Fullscreen Background Video */}
      <motion.div 
        style={isMobile ? undefined : { y }}
        className="absolute inset-0 w-full h-full z-0"
      >
        <div className="absolute inset-0 bg-emerald-900/40 z-10 mix-blend-multiply" /> 
        <div
          id="hero-video-container"
          className="w-full h-full absolute inset-0 z-0"
        >
            <video
              ref={videoRef}
              id="hero-video"
              data-hero-video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover grayscale-[30%] contrast-110 brightness-90"
              onLoadedData={() => setIsVideoLoaded(true)}
            >
              <source src={heroVideo} type="video/mp4" />
              Je browser ondersteunt geen video.
            </video>
        </div>
      </motion.div>

      {/* Content Overlay */}
      <div className="relative z-20 h-full container mx-auto px-4 md:px-6 flex flex-col justify-center items-center text-center">
        {isVideoLoaded && (
          <motion.div
            style={isMobile ? undefined : { opacity }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-6xl mx-auto flex flex-col items-center justify-center h-full pt-20"
          >
            <motion.h1 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="text-[6vw] md:text-[5vw] font-heading font-bold tracking-tighter leading-[1.1] text-white drop-shadow-2xl select-none max-w-5xl"
            >
              Vitaal leven voor jou en je bedrijf
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col items-center mt-12 gap-6"
            >
              <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto px-4">
                <Button 
                  onClick={() => setLocation('/coaching')}
                  className="w-full sm:w-72 bg-white text-black hover:bg-white/90 rounded-full h-14 text-sm font-bold uppercase tracking-widest transition-all hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                >
                  Ik wil vitaler worden
                </Button>
                 <Button 
                  variant="outline"
                  onClick={() => setLocation('/ondernemers')}
                  className="w-full sm:w-72 border-white text-white hover:bg-white/10 rounded-full h-14 text-sm font-bold uppercase tracking-widest transition-all backdrop-blur-md"
                >
                  Ik ben ondernemer
                </Button>
              </div>
              
              <button 
                onClick={() => setLocation('/ebook')}
                className="text-white/80 hover:text-white text-sm font-medium border-b border-white/30 hover:border-white transition-all pb-0.5 mt-2"
              >
                Gratis e-book: Vitaler ouder worden
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
