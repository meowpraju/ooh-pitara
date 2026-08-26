import gsap from "gsap";

export function animateGalleryItemHover(imageEl: HTMLElement, isHovered: boolean) {
  if (typeof window === "undefined" || !imageEl) return;

  gsap.to(imageEl, {
    scale: isHovered ? 1.06 : 1,
    duration: 0.6,
    ease: "power2.out",
  });
}
