import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function initHorizontalScroll(
  container: HTMLElement,
  track: HTMLElement
) {
  if (typeof window === "undefined" || !container || !track) return;

  gsap.registerPlugin(ScrollTrigger);

  const scrollWidth = track.scrollWidth - container.clientWidth;

  if (scrollWidth <= 0) return;

  return gsap.to(track, {
    x: -scrollWidth,
    ease: "none",
    scrollTrigger: {
      trigger: container,
      pin: true,
      scrub: 1,
      start: "top top",
      end: () => `+=${scrollWidth}`,
      invalidateOnRefresh: true,
    },
  });
}
