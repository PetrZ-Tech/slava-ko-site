import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Container } from "@/components/ui/Container";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.title + " — Слава и Ко",
    description: project.summary,
    ...(project.demo ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#20362B] text-[#F3F1EC] shadow-lg">
        <Container className="flex min-h-14 items-center justify-between gap-4 sm:min-h-16">
          <Link href="/" className="flex items-center gap-2 font-semibold"><span className="grid size-9 place-items-center rounded-md border border-[#B79A6B]/60 text-xs">СК</span>Слава и Ко</Link>
          <Link href="/#projects" className="rounded-md border border-white/30 px-3 py-2 text-xs font-medium sm:text-sm">← Все проекты</Link>
        </Container>
      </header>
      <main className="bg-[#F3F1EC] py-8 sm:py-14">
        <Container>
          <nav aria-label="Хлебные крошки" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-[#6D6A64]">
            <Link href="/">Главная</Link><span aria-hidden="true">/</span><Link href="/#projects">Проекты</Link><span aria-hidden="true">/</span><span aria-current="page">{project.title}</span>
          </nav>
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#556B57]">{project.category}</p>
              <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">{project.title}</h1>
              {project.demo && <p className="mt-4 inline-block rounded-md border border-[#B79A6B] px-3 py-2 text-sm font-medium">Демонстрационный проект</p>}
              <p className="mt-5 text-lg leading-8 text-[#6D6A64]">{project.summary}</p>
              <p className="mt-4 leading-7 text-[#6D6A64]">{project.description}</p>
              <Link href="/#contacts" className="mt-7 inline-flex min-h-12 items-center rounded-md bg-[#2F4A3C] px-5 py-3 font-semibold text-[#FCFBF8] hover:bg-[#20362B]">Хочу подобный проект</Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#20362B]">
              <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width:1024px) 50vw, 100vw" style={{ objectPosition: project.cover.position ?? "center" }} className="object-cover"/>
            </div>
          </div>
          <section className="mt-12 border-t border-[#2F4A3C]/15 pt-9 sm:mt-16">
            <h2 className="text-3xl font-semibold">{project.demo ? "Иллюстрации" : "Фотографии объекта"}</h2>
            <p className="mb-6 mt-3 text-sm leading-6 text-[#6D6A64]">Нажмите на фотографию для просмотра в полном размере.</p>
            <ProjectGallery photos={project.photos}/>
          </section>
          <div className="mt-10 flex flex-wrap gap-4 border-t border-[#2F4A3C]/15 pt-7">
            <Link href="/#projects" className="inline-flex min-h-12 items-center rounded-md border border-[#2F4A3C]/40 px-5 py-3 font-semibold text-[#2F4A3C]">← Все проекты</Link>
            <Link href="/#contacts" className="inline-flex min-h-12 items-center rounded-md bg-[#2F4A3C] px-5 py-3 font-semibold text-[#FCFBF8]">Обсудить проект</Link>
          </div>
        </Container>
      </main>
      <footer className="bg-[#101312] py-7 text-[#F3F1EC]"><Container className="flex flex-wrap items-center justify-between gap-3 text-sm"><Link href="/">Слава и Ко</Link><span>© 2026</span></Container></footer>
    </>
  );
}
