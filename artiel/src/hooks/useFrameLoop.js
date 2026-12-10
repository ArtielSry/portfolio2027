import { useEffect, useRef, useState } from "react";

// Animación en bucle de frames (animateFrames de logic.js).
// Solo avanza mientras el contenedor es visible en pantalla.
export default function useFrameLoop(frameCount, frameDuration) {
  const ref = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || frameCount < 1) return;

    let index = 0;
    const id = setInterval(() => {
      const rect = el.getBoundingClientRect();
      const visible = rect.top < window.innerHeight && rect.bottom > 0;
      if (!visible) return;
      setActiveIndex(index);
      index = (index + 1) % frameCount;
    }, frameDuration);

    return () => clearInterval(id);
  }, [frameCount, frameDuration]);

  return [ref, activeIndex];
}
