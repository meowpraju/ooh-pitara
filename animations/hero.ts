import gsap from "gsap";

export function animateHeroIntro(elements: {
  tagline?: HTMLElement | null;
  headline?: HTMLElement | null;
  description?: HTMLElement | null;
  cta?: HTMLElement | null;
  image?: HTMLElement | null;
}) {
  if (typeof window === "undefined") return;

  const tl = gsap.timeline({
    defaults: { ease: "power3.out", duration: 1.0 },
  });

  if (elements.image) {
    tl.fromTo(
      elements.image,
      { scale: 1.15, opacity: 0 },
      { scale: 1, opacity: 0.62, duration: 1.4 }
    );
  }

  const textElements = [
    elements.tagline,
    elements.headline,
    elements.description,
    elements.cta,
  ].filter(Boolean);

  if (textElements.length > 0) {
    tl.fromTo(
      textElements,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.12 },
      elements.image ? "-=0.8" : 0
    );
  }

  return tl;
}
