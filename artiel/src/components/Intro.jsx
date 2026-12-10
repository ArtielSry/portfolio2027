import FrameLoop from "./FrameLoop.jsx";

const frames = (folder, prefix, count) =>
  Array.from({ length: count }, (_, i) => `/portfolio2027/assets/${folder}/${prefix}-${i + 1}.svg`);

const impact = frames("impact-svg", "impact-svg", 6);
const exclamation = frames("exclamation-svg", "exclamation-svg", 4);
const original = frames("original-svg", "original-svg", 4);

export default function Intro() {
  return (
    <section className="intro-art">
      <div className="container-h1-title">
        <h1>
          Experienced <span className="designer-art">Designer</span>
        </h1>
        <FrameLoop
          id="impact-video"
          className="container-impact webm-responsive"
          frames={impact}
          frameDuration={100}
        />
      </div>

      <div className="container-h2-title">
        <h2>
          for <span className="creative-art">creative</span>{" "}
          <span className="brand-art">brands</span>
        </h2>
        <FrameLoop
          id="signal-video"
          className="container-signal webm-responsive"
          frames={exclamation}
          imgClassName="impact-frame exclamation-icon-art"
          frameDuration={120}
        />
      </div>

      <FrameLoop
        id="original-video"
        className="container-original webm-responsive"
        frames={original}
        imgClassName="impact-frame original-animation-art"
        frameDuration={120}
      />

      <div className="container-intro">
        <div className="intro-details">
          <span className="intro-fullname">Soraya Artiel</span>
          <span className="intro-location">Based in Spain</span>
        </div>
        <div className="intro-about-details">
          <div className="intro-about-details-first">
            <p>
              For new projects:{" "}
              <a href="mailto:artielsoraya@gmail.com">artielsoraya@gmail.com</a>
            </p>
            <p>
              UX/UI Designer & Front-End Developer combining interface craft, scalable design systems, and clean code to build accessible, intentional digital experiences. With 3+ years in remote, agile teams, I bridge Figma, React, and WCAG accessibility—using AI thoughtfully and always prioritizing usability, clarity, and detail.
            </p>
          </div>

          <div className="intro-about-details-third">
             <p className="cv-download">
            
              <a href={`${import.meta.env.BASE_URL}CV-SorayaArtiel-Designer.pdf`} download="CV-Soraya-DesignerUX/UI.pdf">Download CV</a>
            </p>
            <ul>
              <li>UX/UI Design</li>
              <li>Front-End Development</li>
              <li>Digital Design</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
