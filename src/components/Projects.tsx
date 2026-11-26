import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <Section className="bg-[#F3F1EC] py-12 sm:py-16 lg:py-20" id="projects">
      <Container>
        <div className="border-t border-[#2F4A3C]/10 pt-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#556B57]">Портфолио</p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Наши проекты</h2>
          <p className="mt-4 max-w-xl leading-7 text-[#6D6A64]">Ремонт, строительство и благоустройство. Откройте карточку, чтобы увидеть фотографии и описание объекта.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {projects.map((project) => (
              <Link href={"/projects/" + project.slug} key={project.slug} className="group flex flex-col overflow-hidden rounded-lg border border-[#2F4A3C]/15 bg-[#FCFBF8] transition hover:border-[#B79A6B] hover:shadow-lg">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#20362B]">
                  <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(max-width: 639px) 100vw, 50vw" style={{ objectPosition: project.cover.position ?? "center" }} className="object-cover transition duration-500 group-hover:scale-105"/>
                  {project.demo && <span className="absolute left-3 top-3 rounded bg-[#101312]/85 px-3 py-1.5 text-xs font-semibold text-white">Демонстрационный проект</span>}
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#556B57]">{project.category}</p>
                  <h3 className="mt-2 text-2xl font-semibold leading-tight">{project.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#6D6A64]">{project.summary}</p>
                  <span className="mt-auto pt-5 text-sm font-semibold text-[#2F4A3C] group-hover:underline">Подробнее о проекте →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
