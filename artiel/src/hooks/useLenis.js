import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";

export default function useLenis() {
  const lenisRef = useRef(null);
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
    });

    lenisRef.current = lenis;
    window.lenis = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      delete window.lenis;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    // 1. Subir arriba de forma inmediata al cambiar de ruta
    lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    // 2. Esperar a que el nuevo DOM se pinte y forzar recálculo de altura/límite
    let rafId = requestAnimationFrame(() => {
      lenis.resize();
      lenis.scrollTo(0, { immediate: true, force: true });
    });

    return () => cancelAnimationFrame(rafId);
  }, [pathname, search, hash]);
}