"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "./ui";

const sections = ["home", "work", "experience", "about", "skills", "education", "certifications", "contact"];
const menuItems = sections.slice(1, -1);

function useActiveSection(onHome: boolean) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!onHome) return;

    const items = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    if (!items.length) return;
    const header = document.querySelector("header")!;
    let frame = 0;
    let previous = "";
    function update() {
      frame = 0;
      const top = header.offsetHeight;
      const marker = top + Math.min(130, window.innerHeight * 0.2);
      let current = items[0];
      for (const section of items) {
        if (section.getBoundingClientRect().top > marker) break;
        current = section;
      }
      // On tall screens more than one final section can share the last scroll position.
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        const target = items.find(item => item.id === window.location.hash.slice(1));
        current = target && target.getBoundingClientRect().top >= top - 2
          ? target : items[items.length - 1];
      }
      if (previous !== current.id) {
        previous = current.id;
        setActive(current.id);
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    items.forEach(item => observer.observe(item));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("hashchange", schedule);
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [onHome]);
  return active;
}

export default function Navigation() {
  const path = usePathname();
  const onHome = path === "/";
  const section = useActiveSection(onHome);
  const current = onHome ? section : path.slice(1);
  const [open, setOpen] = useState(false);
  const menuSection = !open && menuItems.includes(current) ? current : "";
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  const underline = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const bar = nav.current!;
    const line = underline.current!;
    const link = bar.querySelector<HTMLAnchorElement>("a[aria-current]");
    if (!link) {
      line.removeAttribute("style");
      return;
    }

    const align = () => {
      const bounds = link.getBoundingClientRect();
      const x = bounds.left - bar.getBoundingClientRect().left + bounds.width * .14;
      line.style.transform = "translateX(" + x + "px) scaleX(" + bounds.width * .72 / 50 + ")";
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(bar);
    observer.observe(link);
    return () => observer.disconnect();
  }, [current]);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent | FocusEvent) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    function close() { setOpen(false); }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 901px)");
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  function item(id: string) {
    const label = id[0].toUpperCase() + id.slice(1);
    const close = () => setOpen(false);
    if (onHome) {
      return <a key={id} href={"#" + id} onClick={close}
        aria-current={id === current ? "location" : undefined}>{label}</a>;
    }
    return <Link prefetch={false} key={id} href={id === "home" ? "/" : "/" + id} onClick={close}
      aria-current={id === current ? "page" : undefined}>{label}</Link>;
  }

  return (
    <header className="masthead">
      <nav ref={nav} className="shell navigation relative flex items-center" aria-label="Main">
        <span ref={underline} className="nav-line" aria-hidden="true" />
        {item("home")}
        <button ref={toggle} type="button" aria-controls="sections" aria-expanded={open}
          aria-label={menuSection ? "Menu, current section " + menuSection : "Menu"}
          className="menu-toggle items-center gap-2" onClick={() => setOpen(!open)}>
          <Icon name={open ? "x" : "menu"} />
          {menuSection ? <span className="menu-section">{menuSection}</span> : "Menu"}
        </button>
        <div id="sections" data-open={open} className="section-links flex">
          {menuItems.map(item)}
        </div>
        <div className="contact-group ml-auto flex items-center">
          {item("contact")}
          <Link prefetch={false} href={onHome ? "#home" : "/"} className="portrait avatar" aria-label="Abin Scaria, home"
            onClick={() => setOpen(false)}>
            <Image src="/portrait.jpeg" alt="" width={42} height={54} loading="eager" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
