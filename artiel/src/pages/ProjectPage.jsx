import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects.jsx";
import Header from "../components/Header.jsx";

function getBgSrc(bg) {
  return typeof bg === "string" ? bg : (bg?.src ?? bg?.url);
}

const pad = (n) => String(n).padStart(2, "0");

export default function ProjectPage() {
  const { slug } = useParams();
  const currentIndex = projects.findIndex((p) => (p.slug ?? p.id) === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : null;
  const nextProject =
    currentIndex >= 0
      ? projects[(currentIndex + 1) % projects.length]
      : projects[0];
  const prevProject =
    currentIndex >= 0
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : projects[projects.length - 1];

  const frames = project?.frames ?? [];
  const trackRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const isLightboxOpen = lightboxIndex !== null;

  const closeLightbox = () => setLightboxIndex(null);
  const showPrev = () =>
    setLightboxIndex((i) =>
      i === null ? i : (i - 1 + frames.length) % frames.length,
    );
  const showNext = () =>
    setLightboxIndex((i) => (i === null ? i : (i + 1) % frames.length));

  const scrollCarousel = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    setLightboxIndex(null);
    window.scrollTo(0, 0);
  }, [slug]);

  // Lightbox: teclado + bloqueo del scroll del body
  useEffect(() => {
    if (!isLightboxOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLightboxOpen, frames.length]);

  useEffect(() => {
    if (!project) {
      document.title = "Project not found";
      return;
    }

    document.title = `${project.title} — Projects`;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && (project.summary || project.description)) {
      metaDescription.setAttribute(
        "content",
        project.summary || project.description,
      );
    }
  }, [project]);

  if (!project) {
    return (
      <>
        <Header />
        <main className="project-single-page">
          <h1 className="pp-title">Not found</h1>
          <p className="pp-summary">
            The requested project does not exist or is no longer available.
          </p>
          <Link to="/" className="back-to-work-btn">
            <span aria-hidden="true">←</span> All projects
          </Link>
        </main>
      </>
    );
  }

  const previewSrc = getBgSrc(project.backgrounds?.[0]);
  const previewAlt = project.title ?? "Project preview";

  const meta = {
    role: project.role || "Design and development",
    year: project.year || "2026",
    tools: project.tools || ["Figma", "UI/UX Design", "Frontend"],
  };

  const summary = project.summary || project.description || "";

  const problem =
    project.problem ||
    "Define a clear and cohesive experience that solves the user's main need without friction or visual noise.";

  const processText =
    project.processText ||
    (typeof project.caseStudy === "string"
      ? project.caseStudy
      : "Flow structure, wireframes, and iterative visual design with attention to hierarchy, spacing, and responsiveness across screen sizes.");

  const decisionsText =
    project.decisionsText ||
    (project.highlights?.length
      ? project.highlights.join(" · ")
      : "Reusable component system, clear interface states, and a focus on readability.");

  const outcomeText =
    project.outcomeText ||
    "Cohesive final interface ready for production, maintaining art direction across every screen.";

  const toolsFormatted = Array.isArray(meta.tools)
    ? meta.tools.join(", ")
    : meta.tools;

  const specs = [
    { label: "Role", value: meta.role },
    { label: "Tools", value: toolsFormatted },
    { label: "Year", value: meta.year },
  ];

  const story = [
    { label: "Problem", text: problem },
    { label: "Process", text: processText },
    { label: "Key decisions", text: decisionsText },
    { label: "Outcome", text: outcomeText },
  ];

  const prevSlug = prevProject?.slug ?? prevProject?.id;
  const nextSlug = nextProject?.slug ?? nextProject?.id;

  return (
    <>
      <Header />
      <main className="project-single-page">
        {/* ── Nav ─────────────────────────────── */}
        <nav aria-label="Project navigation" className="pp-nav">
          {prevProject && (
            <Link to={`/work/${prevSlug}`} className="back-to-work-btn">
              <span aria-hidden="true">←</span> Previous project
            </Link>
          )}

          <span className="pp-nav-count" aria-hidden="true">
            {pad(currentIndex + 1)} / {pad(projects.length)}
          </span>

          {nextProject && (
            <Link to={`/work/${nextSlug}`} className="back-to-work-btn">
              Next project <span aria-hidden="true">→</span>
            </Link>
          )}
        </nav>

        <article>
          {/* ── Hero ────────────────────────────── */}
          <header className="pp-hero">
            <p className="pp-kicker">
              <span>Case study</span>
              <span>{meta.year}</span>
            </p>

            <h1 className="pp-title">{project.title}</h1>

            <div className="pp-hero-grid">
              {summary && <p className="pp-summary">{summary}</p>}

              <dl className="pp-specs">
                {specs.map(({ label, value }) => (
                  <div className="pp-spec" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </header>

          {/* ── Screens ─────────────────────────── */}
          {frames.length > 0 && (
            <section
              aria-labelledby="screens-heading"
              className="screens-carousel"
            >
              <div className="screens-carousel-head">
                <h2 id="screens-heading" className="pp-section-title">
                  Screens <span>({pad(frames.length)})</span>
                </h2>

                {frames.length > 1 && (
                  <div className="screens-carousel-controls">
                    <button
                      type="button"
                      className="screens-carousel-btn"
                      aria-label="Previous screens"
                      onClick={() => scrollCarousel(-1)}
                    >
                      <span aria-hidden="true">←</span>
                    </button>
                    <button
                      type="button"
                      className="screens-carousel-btn"
                      aria-label="Next screens"
                      onClick={() => scrollCarousel(1)}
                    >
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="screens-carousel-track" ref={trackRef}>
                {frames.map((frameSrc, idx) => (
                  <button
                    key={frameSrc}
                    type="button"
                    className="screens-carousel-slide"
                    aria-label={`Enlarge screen ${idx + 1} of ${project.title}`}
                    onClick={() => setLightboxIndex(idx)}
                  >
                    <img
                      src={frameSrc}
                      alt={`${project.title} — screenshot ${idx + 1}`}
                      loading={idx < 2 ? "eager" : "lazy"}
                      draggable="false"
                    />
                    <span className="screens-carousel-tag">{pad(idx + 1)}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* ── Story (4 cuadros: Problem, Process, Key decisions, Outcome) ── */}
          <section aria-label="Case study" className="pp-story">
            {story.map(({ label, text }, i) => (
              <div className="pp-story-cell" key={label}>
                <span className="pp-story-num">{pad(i + 1)}</span>
                <h2 className="pp-label">{label}</h2>
                <p>{text}</p>
              </div>
            ))}
          </section>
        </article>
      </main>

      {/* ── Lightbox ──────────────────────────────── */}
      {isLightboxOpen && frames[lightboxIndex] && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — screen ${lightboxIndex + 1} of ${frames.length}`}
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close"
            onClick={closeLightbox}
          >
            <span aria-hidden="true">×</span>
          </button>

          {frames.length > 1 && (
            <button
              type="button"
              className="lightbox-nav lightbox-nav--prev"
              aria-label="Previous screen"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
            >
              <span aria-hidden="true">←</span>
            </button>
          )}

          <img
            className="lightbox-img"
            src={frames[lightboxIndex]}
            alt={`${project.title} — screenshot ${lightboxIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
          />

          {frames.length > 1 && (
            <button
              type="button"
              className="lightbox-nav lightbox-nav--next"
              aria-label="Next screen"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
            >
              <span aria-hidden="true">→</span>
            </button>
          )}

          <span className="lightbox-count" aria-hidden="true">
            {pad(lightboxIndex + 1)} / {pad(frames.length)}
          </span>
        </div>
      )}
    </>
  );
}