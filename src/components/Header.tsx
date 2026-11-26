"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";

const navItems = [
  { label: "О компании", href: "#about" },
  { label: "Услуги", href: "#services" },
  { label: "Этапы", href: "#process" },
  { label: "Проекты", href: "#projects" },
  { label: "Контакты", href: "#contacts" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky inset-x-0 top-0 z-[100] border-b border-[#F3F1EC]/12 bg-[#20362B] text-[#F3F1EC] shadow-lg">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-white focus:p-3 focus:text-black">К содержимому</a>
      <Container>
        <div className="flex h-14 items-center justify-between gap-2 sm:h-16 lg:h-[68px]">
          <a href="#top" onClick={() => setOpen(false)} className="flex min-w-0 items-center gap-2.5" aria-label="Слава и Ко — начало страницы">
            <span className="grid size-9 shrink-0 place-items-center rounded-md border border-[#B79A6B]/60 text-xs font-bold sm:size-10">СК</span>
            <span className="text-sm font-semibold sm:text-base">Слава и Ко<span className="hidden text-xs font-normal text-[#F3F1EC]/75 sm:block">Строительство и ремонт</span></span>
          </a>
          <nav className="hidden items-center gap-1 text-sm font-semibold lg:flex" aria-label="Основная навигация">
            {navItems.map((item) => <a className="header-nav-link rounded-full px-3 py-2" href={item.href} key={item.href}>{item.label}</a>)}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <a href="#contacts" onClick={() => setOpen(false)} className="rounded-md border border-[#B79A6B]/60 px-3 py-2 text-xs font-semibold hover:bg-[#B79A6B] hover:text-[#101312] sm:text-sm">Обсудить проект</a>
            <button ref={toggle} type="button" className="grid size-11 place-items-center rounded-md border border-white/25 lg:hidden" aria-label={open ? "Закрыть меню" : "Открыть меню"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18"/> : <path d="M4 6h16M4 12h16M4 18h16"/>}
              </svg>
            </button>
          </div>
        </div>
        {open && <nav id="mobile-navigation" aria-label="Мобильная навигация" className="grid border-t border-white/15 py-3 lg:hidden">
          {navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 font-medium hover:bg-white/10">{item.label}</a>)}
        </nav>}
      </Container>
    </header>
  );
}
