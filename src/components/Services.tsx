import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const services = [
  {
    title: "Ремонт квартир и домов",
    description: "Капитальный и дизайнерский ремонт, инженерные коммуникации, черновые и чистовые работы.",
    items: ["Демонтаж и подготовка", "Инженерные коммуникации", "Чистовая отделка", "Уборка и сдача объекта"],
  },
  {
    title: "Благоустройство участка",
    description: "Комплексное оформление территории вокруг дома — от планировки до озеленения.",
    items: ["Опорные стены, заборы и ворота", "Парковка, дорожки и террасы", "Ливневки и дренаж", "Навесы, бани и хозяйственные постройки", "Автополив, освещение, газон"],
  },
  {
    title: "Строительство домов под ключ",
    description: "От выбора участка и проектирования до строительства и подготовки дома к эксплуатации.",
    items: ["Помощь с выбором участка", "Инженерные изыскания", "Проектирование", "Фундамент, коробка, кровля и фасад", "Инженерные сети и отделка"],
  },
];

export function Services() {
  return (
    <Section className="bg-[#F3F1EC] py-12 sm:py-16 lg:py-20" id="services">
      <Container>
        <div className="grid items-center gap-8 border-t border-[#2F4A3C]/15 pt-10 lg:grid-cols-[1fr_0.65fr]">
          <div>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Основные направления работы</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#6D6A64]">От ремонта отдельных помещений до комплексного строительства дома и благоустройства участка.</p>
            <a href="#projects" className="mt-5 inline-flex min-h-11 items-center font-semibold text-[#2F4A3C] underline underline-offset-4">Посмотреть фотографии объекта →</a>
          </div>
          <figure className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#20362B]">
            <Image src="/images/projects/real-order-01/photo-03.webp" alt="Интерьер спальни на реальном объекте" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_55%]" />
            <figcaption className="absolute bottom-3 left-3 rounded-md bg-black/70 px-3 py-2 text-xs font-medium text-white">Фото реального объекта</figcaption>
          </figure>
        </div>
        <div className="mt-9 grid gap-4 lg:grid-cols-3">
          {services.map((service, index) => (
            <article key={service.title} className="flex flex-col rounded-lg border border-[#2F4A3C]/15 bg-[#FCFBF8] p-6 sm:p-7">
              <span className="text-sm font-bold tracking-wider text-[#556B57]">0{index + 1}</span>
              <h3 className="mt-3 text-2xl font-semibold leading-tight">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#6D6A64]">{service.description}</p>
              <ul className="mt-5 space-y-2 border-t border-[#2F4A3C]/10 pt-5 text-sm leading-6 text-[#6D6A64]">
                {service.items.map((item) => <li className="flex gap-3" key={item}><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#B79A6B]"/>{item}</li>)}
              </ul>
              <a href="#contacts" className="mt-auto inline-flex min-h-11 items-center pt-6 text-sm font-semibold text-[#2F4A3C] hover:underline">Обсудить задачу →</a>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
