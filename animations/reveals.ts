import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function initScrollReveals() {
  if (typeof window === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);

  const revealElements = document.querySelectorAll("[data-reveal]");
  revealElements.forEach((el) => {
    gsap.fromTo(
      el,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );
  });
}

export function animateParallax(element: HTMLElement, speed = 0.2) {
  if (typeof window === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);

  return gsap.to(element, {
    yPercent: speed * 100,
    ease: "none",
    scrollTrigger: {
      trigger: element,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });
}
