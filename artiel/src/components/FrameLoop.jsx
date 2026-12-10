import FrameSequence from "./FrameSequence.jsx";
import useFrameLoop from "../hooks/useFrameLoop.js";

// Contenedor con animación en bucle (impact-video, signal-video, original-video, featured-video)
export default function FrameLoop({ id, className, frames, imgClassName, frameDuration }) {
  const [ref, activeIndex] = useFrameLoop(frames.length, frameDuration);

  return (
    <div id={id} className={className} ref={ref}>
      <FrameSequence frames={frames} imgClassName={imgClassName} activeIndex={activeIndex} />
    </div>
  );
}
