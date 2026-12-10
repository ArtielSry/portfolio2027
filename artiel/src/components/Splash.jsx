import { useEffect, useState } from "react";

const PAUSES = [0, 6, 91, 100];

export default function Splash() {
  const [progress, setProgress] = useState(0);
  const [hiding, setHiding] = useState(false);
  const [gone, setGone] = useState(false);

  // Misma lógica que la sección 5 de logic.js
  useEffect(() => {
    document.body.classList.add("splash-active");

    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));

    let percent = 0;
    let paused = false;

    const interval = setInterval(() => {
      if (paused) return;
      setProgress(percent);

      if (PAUSES.includes(percent)) {
        paused = true;
        later(() => {
          paused = false;
          if (percent === 100) {
            later(() => {
              setHiding(true);
              later(() => {
                document.body.classList.remove("splash-active");
                setGone(true);
              }, 300);
            }, 500);
          }
        }, 600);
      }

      if (percent < 100) percent++;
      else clearInterval(interval);
    }, 10);

    return () => {
      clearInterval(interval);
      timers.forEach(clearTimeout);
      document.body.classList.remove("splash-active");
    };
  }, []);

  if (gone) return null;

  return (
<section
  id="splash-artielstudio"
  style={hiding ? { opacity: 0, visibility: "hidden" } : undefined}
  aria-busy={!hiding}
>
  <div className="splash-container-artielstudio">
    <div className="splash-column-container-artielstudio">
      <div className="splash-subcontainer-artielstudio">
        {/*
        <div className="icon-artiel">
          <img src="/portfolio2027/assets/public/soraya.svg" alt="artiel name" />
        </div>
        */}

        <div className="container-artielstudio-logo-splash-video">
          <video
            loop
            muted
            autoPlay
            playsInline
            preload="metadata"
            className="artielstudio-logo-splash-video"
          >
            <source
              src="/portfolio2027/assets/public/artielstudio-animation.webm"
              type="video/webm"
            />
            Tu navegador no soporta vídeo en formato WebM.
          </video>
        </div>

        {/*
        <div className="icon-studio">
          <img src="/portfolio2027/assets/public/artiel.svg" alt="studio name" />
        </div>
        */}
      </div>

      <div className="splash-loading-artielstudio">
        <span id="loading-artielstudio">{progress}%</span>
      </div>
    </div>
  </div>
</section>
  );
}
