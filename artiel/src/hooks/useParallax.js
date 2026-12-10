import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useParallax() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isTablet: "(max-width: 1023px) and (min-width: 501px)",
        isMobile: "(max-width: 500px)",
      },
      (context) => {
        const { isTablet, isMobile } = context.conditions;
        let yStart = "-20%";
        let yEnd = "18%";

        if (isTablet) {
          yStart = "-25%";
          yEnd = "10%";
        } else if (isMobile) {
          yStart = "-20%";
          yEnd = "10%";
        }

        gsap.utils
          .toArray(".section-profile-picture, .project-newversion-visual")
          .forEach((section) => {
            const image = section.querySelector(
              ".index-profile-picture, .bg-trigger-visual"
            );
            if (image) {
              gsap.fromTo(
                image,
                { y: yStart },
                {
                  y: yEnd,
                  ease: "none",
                  scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                  },
                }
              );
            }
          });
      }
    );

    const lenis = window.lenis;
    const handleLenisScroll = () => ScrollTrigger.update();

    if (lenis) {
      lenis.on("scroll", handleLenisScroll);
    }

    let resizeTimeout;
    const onResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        window.lenis?.resize();
        ScrollTrigger.refresh();
      }, 200);
    };
    window.addEventListener("resize", onResize);

    // Refrescar ScrollTrigger tras montar los elementos de la nueva ruta
    const rafId = requestAnimationFrame(() => {
      window.lenis?.resize();
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimeout);
      if (lenis) {
        lenis.off("scroll", handleLenisScroll);
      }
      mm.revert();
    };
  }, [pathname, search]);
}