import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/hero-study-abroad.jpg";
import { trackLead } from "../lib/facebookPixel";

const heroHeadlineIntro = "Your most-needed guideline for ";
const heroHeadlines = [
  "English proficiency is here.",
  "Duolingo English Test",
  "IELTS",
  "Study Abroad",
].map((phrase) => heroHeadlineIntro + phrase);
const staticHeadline = heroHeadlines.at(-1);
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const typingDelay = 55;
const firstFrame = { headline: heroHeadlines[0], length: 0, showFollowup: false, typing: true };
const staticFrame = { headline: staticHeadline, length: staticHeadline.length, showFollowup: true, typing: false };

function* headlineFrames() {
  for (let phraseNumber = 0; ; phraseNumber += 1) {
    const headline = heroHeadlines[phraseNumber % heroHeadlines.length];
    const firstPhrase = phraseNumber === 0;
    const start = firstPhrase ? 1 : heroHeadlineIntro.length + 1;

    for (let length = start; length <= headline.length; length += 1) {
      const phraseComplete = length === headline.length;
      yield {
        headline,
        length,
        showFollowup: !firstPhrase || phraseComplete,
        typing: true,
        delay: phraseComplete ? 1500 : typingDelay,
      };
    }

    for (let length = headline.length - 1; length >= heroHeadlineIntro.length; length -= 1) {
      yield { headline, length, showFollowup: true, typing: true, delay: 42 };
    }
  }
}

export default function HeroSection() {
  const [frame, setFrame] = useState(() =>
    window.matchMedia(reducedMotionQuery).matches ? staticFrame : firstFrame,
  );

  useEffect(() => {
    const motionPreference = window.matchMedia(reducedMotionQuery);
    if (motionPreference.matches) return;

    const frames = headlineFrames();
    let timeoutId;

    function advanceHeadline() {
      const { value: nextFrame } = frames.next();
      setFrame(nextFrame);
      timeoutId = window.setTimeout(advanceHeadline, nextFrame.delay);
    }

    function finishWithReducedMotion(event) {
      if (!event.matches) return;
      window.clearTimeout(timeoutId);
      setFrame(staticFrame);
    }

    timeoutId = window.setTimeout(advanceHeadline, typingDelay);
    motionPreference.addEventListener("change", finishWithReducedMotion);
    return () => {
      window.clearTimeout(timeoutId);
      motionPreference.removeEventListener("change", finishWithReducedMotion);
    };
  }, []);

  const headlineLetters = Array.from(frame.headline, (character, index) => (
    <span
      key={index}
      className={`${index >= heroHeadlineIntro.length ? "text-amber-300 " : ""}${index < frame.length ? "hero-headline-letter" : "invisible"}`}
    >
      {character}
    </span>
  ));
  if (frame.typing) {
    headlineLetters.splice(frame.length, 0, <span className="hero-headline-cursor" key="cursor" />);
  }

  return (
    <section className="relative min-h-screen">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-[position:70%_center] md:bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      <div className="absolute inset-0 bg-black/55 md:bg-transparent md:bg-gradient-to-r md:from-black/50 md:via-black/35 md:to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full px-4 lg:px-12">
        <div className="flex min-h-screen items-center pt-24">
          <div
            className={`max-w-2xl space-y-6 text-white ${frame.showFollowup ? "hero-intro-revealed" : "hero-intro-pending"}`}
          >
            {/* Tags */}
            <div className="inline-flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-white/20 px-3 py-1 border border-white/30">
                Duolingo
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 border border-white/30">
                IELTS
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 border border-white/30">
                PTE
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 border border-white/30">
                Mock Tests
              </span>
            </div>

            {/* Headline */}
            <h1
              aria-label={staticHeadline}
              className="grid text-4xl font-extrabold leading-tight tracking-tight md:text-6xl"
            >
              <span aria-hidden="true" className="invisible col-start-1 row-start-1">
                {heroHeadlines[0]}
              </span>
              <span aria-hidden="true" className={`col-start-1 row-start-1${frame.typing ? " hero-headline-typing" : ""}`}>
                {headlineLetters}
              </span>
            </h1>

            {/* Subheadline */}
            <p className="hero-intro-subheadline max-w-xl text-base leading-relaxed text-white/95 md:text-lg">
              Practice for Duolingo, IELTS, and PTE with guided lessons,
              exam-style questions, and a clear step-by-step plan.
            </p>

            {/* CTA buttons */}
            <div className="hero-intro-actions flex flex-wrap gap-3 pt-2">
              {/* Enroll Now */}
              <Link
                to="/programs"
                onClick={() =>
                  trackLead({
                    content_name: "Programs Page",
                    source: "Hero Section",
                    button_text: "Enroll Now",
                  })
                }
                className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100"
              >
                Enroll Now
              </Link>

              {/* Book a Test */}
              <Link
                to="/book-test"
                onClick={() =>
                  trackLead({
                    content_name: "Book Test",
                    source: "Hero Section",
                    button_text: "Book a Test",
                  })
                }
                className="rounded-xl border border-white/40 px-6 py-3 text-sm font-bold text-white hover:bg-white/10"
              >
                Book a Test
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
