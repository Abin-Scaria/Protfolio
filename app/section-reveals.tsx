"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const revealTargets = [
  ".title", ".project", ".timeline", ".studies article", ".bio > *",
  ".skill-grid > section", ".certificates article", ".contact .panel > div",
].join(", ");

// Observe cards separately so lower rows only start as they approach the viewport.
function observeEntrances(main: HTMLElement) {
  const observer = new IntersectionObserver(entries => {
    const siblings = new Map<Element, number>();
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio < .15 || !(target instanceof HTMLElement)) continue;
      observer.unobserve(target);
      const group = target.parentElement!;
      const index = siblings.get(group) ?? 0;
      siblings.set(group, index + 1);
      target.style.setProperty("--delay", Math.min(index, 3) * 105 + "ms");
      target.classList.add("entered");
    }
  }, { threshold: .15, rootMargin: "0px 0px -6% 0px" });

  main.querySelectorAll(revealTargets).forEach(node => observer.observe(node));
  const grid = main.querySelector(".skill-grid");
  const updates = new MutationObserver(records => {
    for (const record of records) {
      record.removedNodes.forEach(node => { if (node instanceof Element) observer.unobserve(node); });
      record.addedNodes.forEach(node => { if (node instanceof Element) observer.observe(node); });
    }
  });
  if (grid) updates.observe(grid, { childList: true });
  return () => {
    observer.disconnect();
    updates.disconnect();
  };
}

// Write only to the moving layer. Pointer events do not trigger React renders.
function followPointer(area: HTMLElement, layer: HTMLElement, parallax: boolean) {
  let frame = 0;
  function move(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = area.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      const dx = parallax ? (.5 - x / box.width) * 26 : x;
      const dy = parallax ? (.5 - y / box.height) * 16 : y;
      layer.style.transform = "translate3d(" + dx + "px," + dy + "px,0)";
    });
  }
  function reset() {
    cancelAnimationFrame(frame);
    layer.style.removeProperty("transform");
  }
  area.addEventListener("pointermove", move);
  area.addEventListener("pointerleave", reset);
  return () => {
    reset();
    area.removeEventListener("pointermove", move);
    area.removeEventListener("pointerleave", reset);
  };
}

export default function SectionReveals() {
  const path = usePathname();

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main || !("IntersectionObserver" in window)) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const pointer = matchMedia("(hover: hover) and (pointer: fine)");
    const cleanup: Array<() => void> = [];
    function clear() {
      cleanup.splice(0).forEach(dispose => dispose());
    }
    const setup = () => {
      clear();
      if (!motion.matches) return;
      cleanup.push(observeEntrances(main));
      const hero = main.querySelector<HTMLElement>(".hero");
      if (hero) {
        const visibility = new IntersectionObserver(([entry]) => {
          hero.classList.toggle("offscreen", !entry.isIntersecting);
        });
        visibility.observe(hero);
        cleanup.push(() => visibility.disconnect());
      }
      if (!pointer.matches) return;
      main.querySelectorAll<HTMLElement>(".hero-light, .spotlight").forEach(layer => {
        cleanup.push(followPointer(layer.parentElement!, layer, layer.classList.contains("hero-light")));
      });
    };
    setup();
    motion.addEventListener("change", setup);
    pointer.addEventListener("change", setup);
    return () => {
      clear();
      motion.removeEventListener("change", setup);
      pointer.removeEventListener("change", setup);
    };
  }, [path]);

  return null;
}
