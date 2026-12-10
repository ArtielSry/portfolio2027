import { useEffect, useRef, useState } from "react";

const DESKTOP_MIN = 1300;

// Une setupHoverAnimation + el IntersectionObserver de logic.js:
// - >= 1300px: la secuencia corre al pasar el ratón por la tarjeta.
// - < 1300px: corre cuando la tarjeta es visible al 25% y añade "is-animated".
export default function useProjectPreview(frameCount, frameDuration = 1200) {
  const cardRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    let intervalId = null;

    const start = () => {
      if (intervalId) return;
      let index = 0;
      setActiveIndex(0);
      intervalId = setInterval(() => {
        index = (index + 1) % frameCount;
        setActiveIndex(index);
      }, frameDuration);
    };

    const stop = () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
      setActiveIndex(0);
    };

    const onEnter = () => {
      if (window.innerWidth >= DESKTOP_MIN) start();
    };
    const onLeave = () => {
      if (window.innerWidth >= DESKTOP_MIN) stop();
    };

    card.addEventListener("mouseenter", onEnter);
    card.addEventListener("mouseleave", onLeave);

    const observer = new IntersectionObserver(
      (entries) => {
        const isSmallScreen = window.innerWidth < DESKTOP_MIN;
        entries.forEach((entry) => {
          if (!isSmallScreen) {
            setIsAnimated(false);
          } else if (entry.isIntersecting) {
            setIsAnimated(true);
            start();
          } else {
            setIsAnimated(false);
            stop();
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(card);

    return () => {
      card.removeEventListener("mouseenter", onEnter);
      card.removeEventListener("mouseleave", onLeave);
      observer.disconnect();
      if (intervalId) clearInterval(intervalId);
    };
  }, [frameCount, frameDuration]);

  return { cardRef, activeIndex, isAnimated };
}
