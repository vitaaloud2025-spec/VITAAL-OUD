
export function initPerformance() {
  // ===== HERO VIDEO AUTOPLAY =====
  const heroVideo = document.querySelector("[data-hero-video]") as HTMLVideoElement;

  if (heroVideo) {
    // zeker weten dat alle voorwaarden voor autoplay goed staan
    heroVideo.muted = true;
    heroVideo.autoplay = true;
    heroVideo.loop = true;
    heroVideo.playsInline = true;

    const tryPlay = () => {
      const p = heroVideo.play();
      if (p && typeof p.then === "function") {
        p.catch((err) => {
          console.log("Autoplay geblokkeerd, probeer later opnieuw:", err);
        });
      }
    };

    // direct proberen bij laden
    tryPlay();

    // nog een keer proberen bij eerste interactie (vooral mobiel/iPad)
    ["click", "touchstart", "scroll"].forEach((evt) => {
      window.addEventListener(
        evt,
        () => {
          tryPlay();
        },
        { once: true }
      );
    });
  }

  // ===== E-BOOK IFRAME LAZY LOAD =====
  const ebookFrame = document.querySelector("[data-ebook-frame]") as HTMLIFrameElement;

  if (ebookFrame && ebookFrame.dataset.src) {
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const src = ebookFrame.dataset.src;
            if (src) {
              ebookFrame.src = src;
              ebookFrame.removeAttribute("data-src");
            }
            observer.unobserve(ebookFrame);
          });
        },
        { rootMargin: "200px" } // alvast laden net voordat hij in beeld komt
      );

      obs.observe(ebookFrame);
    } else {
      // oude browser: gewoon direct laden
      ebookFrame.src = ebookFrame.dataset.src || "";
      ebookFrame.removeAttribute("data-src");
    }
  }

  // ===== AFBEELDINGEN LAZY LOAD =====
  const lazyImages = document.querySelectorAll("img[data-lazy][data-src]");

  if ("IntersectionObserver" in window) {
    const imgObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const img = entry.target as HTMLImageElement;
          const src = img.dataset.src;
          if (src) {
            img.src = src;
            img.removeAttribute("data-src");
            img.removeAttribute("data-lazy");
          }
          observer.unobserve(img);
        });
      },
      { rootMargin: "200px" }
    );

    lazyImages.forEach((img) => imgObs.observe(img));
  } else {
    // fallback: alles direct laden
    lazyImages.forEach((node) => {
      const img = node as HTMLImageElement;
      const src = img.dataset.src;
      if (src) {
        img.src = src;
        img.removeAttribute("data-src");
        img.removeAttribute("data-lazy");
      }
    });
  }

  // ===== ALTIJD BOVENAAN BEGINNEN =====
  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }
  // We don't force scrollTo(0,0) here because it might interfere with client-side routing
  // But the script asked for it. In a SPA, this usually happens on route change.
  // We'll leave it to the ScrollToTop component which is already in App.tsx
}
