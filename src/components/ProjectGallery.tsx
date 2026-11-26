"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ProjectPhoto } from "@/data/projects";

export function ProjectGallery({ photos }: { photos: ProjectPhoto[] }) {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const photo = photos[active];
  function step(delta: number) {
    setActive((value) => (value + delta + photos.length) % photos.length);
  }
  function openPhoto(index: number, button: HTMLButtonElement) {
    trigger.current = button;
    setActive(index);
    dialog.current?.showModal();
  }
  if (!photo) return null;
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((item, i) => (
          <button key={item.src} type="button" className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-[#20362B]" aria-label={"Открыть фотографию " + (i + 1)} onClick={(event) => openPhoto(i, event.currentTarget)}>
            <Image src={item.src} alt={item.alt} fill sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw" className="object-cover transition duration-300 group-hover:scale-105"/>
            <span aria-hidden="true" className="absolute bottom-2 right-2 rounded-md bg-black/65 px-2 py-1 text-xs text-white">{i + 1} / {photos.length}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label="Просмотр фотографий объекта" onClose={() => trigger.current?.focus()} onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }} className="fixed inset-0 m-auto max-h-[94dvh] w-[min(94vw,900px)] max-w-none rounded-xl bg-[#101312] p-3 text-white backdrop:bg-black/80">
        <div className="flex items-center justify-between gap-3 pb-3">
          <span aria-live="polite" className="text-sm">{active + 1} / {photos.length}</span>
          <button type="button" className="rounded-md border border-white/30 px-4 py-2" onClick={() => dialog.current?.close()}>Закрыть</button>
        </div>
        <div className="relative h-[65dvh] w-full"><Image src={photo.src} alt={photo.alt} fill sizes="90vw" className="object-contain"/></div>
        {photos.length > 1 && <div className="mt-3 flex justify-between gap-3">
          <button type="button" className="rounded-md border border-white/30 px-4 py-2" onClick={() => step(-1)}>← Назад</button>
          <button type="button" className="rounded-md border border-white/30 px-4 py-2" onClick={() => step(1)}>Далее →</button>
        </div>}
      </dialog>
    </>
  );
}
