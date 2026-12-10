import { Link } from "react-router-dom";
import FrameSequence from "./FrameSequence.jsx";
import useProjectPreview from "../hooks/useProjectPreview.js";
import { BackgroundLayers } from "./ProjectCard.jsx";

export default function WorkCard({ project, index }) {
  const { slug, previewId, backgrounds, frames, title, role } = project;
  const { cardRef, activeIndex, isAnimated } = useProjectPreview(frames.length);

  return (
    <Link
      to={`/work/${slug ?? project.id}`}
      ref={cardRef}
      className={`work-card${isAnimated ? " is-animated" : ""}`}
    >

      <div className="work-card__media">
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

      <div className="work-card__info">
        <h3>{title}</h3>
        <p>{role}</p>
      </div>
    </Link>
  );
}