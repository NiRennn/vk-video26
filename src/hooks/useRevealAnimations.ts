import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useRevealAnimations(
  scope: RefObject<HTMLElement | null>,
) {
  useGSAP(
    () => {
      const elements = gsap.utils.toArray<HTMLElement>("[data-reveal]");

      elements.forEach((el) => {
        const y = Number(el.dataset.revealY ?? 40);
        const delay = Number(el.dataset.revealDelay ?? 0);
        const duration = Number(el.dataset.revealDuration ?? 0.8);

        gsap.fromTo(
          el,
          {
            autoAlpha: 0,
            y,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration,
            delay,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
              once: true,
            },
          },
        );
      });

      const checklistItems = gsap.utils.toArray<HTMLElement>(".Checklist__item");

      if (checklistItems.length) {
        gsap.fromTo(
          checklistItems,
          {
            autoAlpha: 0,
            y: 24,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: ".Checklist__list",
              start: "top 85%",
              toggleActions: "play none none none",
              once: true,
            },
          },
        );
      }

      ScrollTrigger.refresh();
    },
    { scope },
  );
}