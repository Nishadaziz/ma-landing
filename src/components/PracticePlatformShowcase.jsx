import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, ClipboardCheck, Clock3, Globe2, Pause, Play } from "lucide-react";
import homeScreenshot from "../assets/practice-platform-home-screen.jpg";
import mocksScreenshot from "../assets/practice-platform-mocks-screen.jpg";
import plansScreenshot from "../assets/practice-platform-plans-screen.jpg";
import "./PracticePlatformShowcase.css";

const platformUrl = "https://test.duomatebd.com/";
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

const features = [
  {
    title: "Focused question practice",
    description: "Work on reading, listening, writing, and speaking one skill at a time.",
    image: homeScreenshot,
    imageAlt: "DuoMate Practice homepage with the Choose my test option.",
    icon: BookOpen,
  },
  {
    title: "Full-length mock tests",
    description: "Practice your pacing with a timed test that covers all four skills.",
    image: mocksScreenshot,
    imageAlt: "DuoMate Practice page for full-length DET mock-test packages.",
    icon: Clock3,
  },
  {
    title: "Answer review",
    description: "Review your responses and see what to practice next.",
    image: plansScreenshot,
    imageAlt: "DuoMate DET plan features, including performance tracking for reviewing practice activity.",
    icon: ClipboardCheck,
  },
];

export default function PracticePlatformShowcase() {
  const panelRef = useRef(null);
  const featureListRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(() => !window.IntersectionObserver);
  const [playing, setPlaying] = useState(() => !window.matchMedia(reducedMotionQuery).matches);

  useEffect(() => {
    const preference = window.matchMedia(reducedMotionQuery);
    function pauseForReducedMotion(event) {
      if (event.matches) setPlaying(false);
    }

    preference.addEventListener("change", pauseForReducedMotion);
    return () => preference.removeEventListener("change", pauseForReducedMotion);
  }, []);

  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(panelRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    const timeout = window.setTimeout(() => setActiveIndex((activeIndex + 1) % features.length), 8000);
    return () => window.clearTimeout(timeout);
  }, [activeIndex, inView, playing]);

  useLayoutEffect(() => {
    const list = featureListRef.current;
    const rows = list.querySelectorAll("button");
    const activeRow = rows[activeIndex];

    function positionMarker() {
      list.style.setProperty("--practice-marker-top", `${activeRow.offsetTop}px`);
      list.style.setProperty("--practice-marker-height", `${activeRow.offsetHeight}px`);
    }

    positionMarker();
    if (!window.ResizeObserver) return;
    const observer = new ResizeObserver(positionMarker);
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [activeIndex]);

  function selectFeature(index) {
    setActiveIndex(index);
    setPlaying(false);
  }

  return (
    <section className="practice-platform" aria-labelledby="practice-platform-heading">
      <div className="practice-platform__panel" ref={panelRef}>
        <div className="practice-platform__header">
          <h2 id="practice-platform-heading">Practice for the Duolingo English Test</h2>
          <a className="practice-platform__visit" href={platformUrl}>
            Open DuoMate Practice <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="practice-platform__layout">
          <div className="practice-platform__preview">
            <div className="practice-platform__bar">
              <span><Globe2 size={16} aria-hidden="true" /> test.duomatebd.com</span>
              <button
                type="button"
                className="practice-platform__playback"
                aria-label={playing ? "Pause preview slideshow" : "Play preview slideshow"}
                onClick={() => setPlaying((current) => !current)}
              >
                {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              </button>
            </div>
            <div className="practice-platform__slides">
              {features.map(({ title, image, imageAlt }, index) => (
                <img
                  key={title}
                  className={index === activeIndex ? "is-active" : undefined}
                  src={image}
                  alt={imageAlt}
                  aria-hidden={index !== activeIndex}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </div>

          <ul ref={featureListRef} className="practice-platform__features">
            {features.map((feature, index) => {
              const { title, description, icon: FeatureIcon } = feature;
              return (
                <li key={title}>
                  <button type="button" aria-pressed={index === activeIndex} onClick={() => selectFeature(index)}>
                    <FeatureIcon className="practice-platform__feature-icon" size={21} strokeWidth={1.65} aria-hidden="true" />
                    <span>
                      <strong>{title}</strong>
                      <span className="practice-platform__description">{description}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
