import { useRef } from "react";
import { Link } from "react-router-dom";
import FrameLoop from "./FrameLoop.jsx";
import WorkCard from "./WorkCard.jsx";
import { projects } from "../data/projects.jsx";

{/* Función para generar rutas de frames SVG 
const featuredFrames = Array.from(
  { length: 9 },
  (_, i) => `/portfolio2027/assets/featured-svg/featured-svg-${i + 1}.svg`
);

*/}


const frames = (folder, prefix, count) =>
  Array.from({ length: count }, (_, i) => `/portfolio2027/assets/${folder}/${prefix}-${i + 1}.svg`);


const featuredFrames = frames("featured-svg", "featured-svg", 4);

// Orden = numeración del badge (01, 02, 03, 04)
const FEATURED_IDS = ["konfigurator", "regenlab", "horoscopeapp",  "foodiebuddy","reunio",    "portimmo", "sound98", "nebula"];

export default function Works() {
  const scrollerRef = useRef(null);

  const featuredProjects = FEATURED_IDS
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean);

  const scroll = (direction) => {
    const el = scrollerRef.current;
    const card = el?.querySelector(".work-card");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <section className="featured-projects-art" style={{ paddingBottom: "5rem" }}>
      <div className="container-featured">
        <div className="container-featured-title">
          <h2>WORKS</h2>
          <FrameLoop
            id="featured-video"
            className="container-featured-text webm-responsive"
            frames={featuredFrames}
            imgClassName="impact-frame featured-animation-art"
            frameDuration={120}
          />
          <div className="container-featured-title-p">
            <p>
              I take the time to truly understand each project — its goals, its message, and its
              brand — so every solution is thoughtfully crafted, never templated.
            </p>
            <div className="container-featured-title-p-contact">
              <p>
                Let's talk:{" "}
                <a href="mailto:artielsoraya@gmail.com">artielsoraya@gmail.com</a>
              </p>
            </div>
          </div>
        </div>

        <div className="works-footer">
          <div className="works-arrows">
            <button type="button" className="screens-carousel-btn" onClick={() => scroll(-1)} aria-label="Previous project">
              ←
            </button>
            <button type="button" className="screens-carousel-btn" onClick={() => scroll(1)} aria-label="Next project">
              →
            </button>
          </div>

         
        </div>

        {/* Carrusel horizontal */}
        <div className="works-scroller" ref={scrollerRef}>
          {featuredProjects.map((project, index) => (
            <WorkCard key={project.id} project={project} index={index} />
          ))}
        </div>

        
      </div>
    </section>
  );
}