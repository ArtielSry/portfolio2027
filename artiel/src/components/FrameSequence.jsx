// Pinta una secuencia de imágenes y muestra solo la activa
// (igual que el display:block / display:none que hacía logic.js).
export default function FrameSequence({ frames, imgClassName = "impact-frame", activeIndex = 0 }) {
  return (
    <>
      {frames.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          className={imgClassName}
          style={{ display: i === activeIndex ? "block" : "none" }}
        />
      ))}
    </>
  );
}
