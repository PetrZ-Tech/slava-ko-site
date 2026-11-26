import type { CSSProperties } from "react";
import { HeroContactActions } from "@/components/HeroContactActions";
import { Container } from "@/components/ui/Container";

const slides = [
  { title: "Готовый дом", image: "/images/hero-slider/hero-03-finished.png", position: "58% center" },
  { title: "Строительство", image: "/images/hero-slider/hero-02-construction.png", position: "55% center" },
  { title: "Проект дома", image: "/images/hero-slider/hero-01-project.png", position: "42% center" },
];

const directions = ["Ремонт и отделка", "Строительство домов", "Благоустройство"];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#101312] text-[#FCFBF8]">
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        {slides.map((slide, index) => (
          <div key={slide.image} className="hero-slide absolute inset-0 bg-cover" style={{
            "--hero-slide-delay": (index * 6) + "s",
            "--hero-slide-desktop-position": "center",
            "--hero-slide-tablet-position": slide.position,
            "--hero-slide-mobile-position": slide.position,
            backgroundImage: "url(" + slide.image + ")",
          } as CSSProperties}/>
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101312]/95 via-[#101312]/75 to-[#101312]/35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101312]/80 to-transparent"/>
      <Container className="flex min-h-[min(720px,calc(100svh-var(--header-height)))] flex-col justify-center py-12 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#D7C198]">Нижний Новгород и область</p>
          <h1 className="text-[clamp(2.1rem,5vw,4rem)] font-semibold leading-[1.06] text-balance">Строим, ремонтируем и благоустраиваем под ключ</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#FCFBF8]/90 sm:text-lg">От идеи и проекта до готового объекта. Ремонт квартир и домов, загородное строительство и благоустройство участков.</p>
          <HeroContactActions />
          <div className="mt-7 flex gap-2" aria-hidden="true">{slides.map((slide, index) => <span key={slide.image} className="hero-slide-indicator h-1 w-9 rounded-full bg-white/30" style={{"--hero-slide-delay": (index * 6) + "s"} as CSSProperties}/>)}</div>
        </div>
        <ul className="mt-10 grid gap-2 border-t border-white/20 pt-5 text-sm font-medium text-[#FCFBF8]/85 sm:grid-cols-3 lg:mt-14">
          {directions.map((item) => <li key={item} className="flex items-center gap-2"><span aria-hidden="true" className="size-1.5 rounded-full bg-[#B79A6B]"/>{item}</li>)}
        </ul>
      </Container>
    </section>
  );
}
