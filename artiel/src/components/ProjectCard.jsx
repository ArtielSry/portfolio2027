import { Link } from "react-router-dom";
import FrameSequence from "./FrameSequence.jsx";
import useProjectPreview from "../hooks/useProjectPreview.js";

// Algunos proyectos tienen dos fondos anidados (Beyond Business, Portimmo).
// Se respeta esa estructura para no alterar el CSS.
export function BackgroundLayers({ backgrounds, children }) {
  const [first, ...rest] = backgrounds;
  return (
    <div className="project-newversion-visual-bg">
      <img src={first} className="bg-trigger-visual" alt="" />
      {rest.length ? <BackgroundLayers backgrounds={rest}>{children}</BackgroundLayers> : children}
    </div>
  );
}

export default function ProjectCard({ project }) {
  const { slug, previewId, backgrounds, frames, title, role, description } = project;
  const { cardRef, activeIndex, isAnimated } = useProjectPreview(frames.length);

  return (
    <Link
      to={`/work/${slug ?? project.id}`}
      ref={cardRef}
      className={`project-newversion${isAnimated ? " is-animated" : ""}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="project-newversion-visual">
        <BackgroundLayers backgrounds={backgrounds}>
          <div className="container-bg-video" id={previewId}>
            <FrameSequence
              frames={frames}
              imgClassName="impact-frame bg-video-trigger-visual-img"
              activeIndex={activeIndex}
            />
          </div>
        </BackgroundLayers>
      </div>
      <div className="project-newversion-info">
        <h3>{title}</h3>
        <span>{role}</span>
        <p>{description}</p>
      </div>
    </Link>
  );
}