import { Container } from "@/components/ui/Container";

const links = [
  { label: "О компании", href: "#about" },
  { label: "Услуги", href: "#services" },
  { label: "Этапы работы", href: "#process" },
  { label: "Проекты", href: "#projects" },
  { label: "Контакты", href: "#contacts" },
];

export function Footer() {
  return (
    <footer className="bg-[#101312] text-[#F3F1EC]">
      <Container>
        <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-3 lg:py-14">
          <div><a href="#top" className="text-xl font-semibold">Слава и Ко</a><p className="mt-4 max-w-xs text-sm leading-7 text-[#F3F1EC]/75">Ремонт, строительство и благоустройство под ключ.</p></div>
          <nav aria-label="Навигация в подвале"><h2 className="font-semibold text-[#B79A6B]">Компания</h2><ul className="mt-4 space-y-3 text-sm">{links.map((link) => <li key={link.href}><a className="hover:underline" href={link.href}>{link.label}</a></li>)}</ul></nav>
          <div><h2 className="font-semibold text-[#B79A6B]">Регион работы</h2><p className="mt-4 text-sm leading-7 text-[#F3F1EC]/75">Нижний Новгород и Нижегородская область</p></div>
        </div>
        <div className="border-t border-white/15 py-6 text-sm text-[#F3F1EC]/70">© 2026 Слава и Ко</div>
      </Container>
    </footer>
  );
}
