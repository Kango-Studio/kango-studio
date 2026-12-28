"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";
import Container from "../ui/Container";
import projects from "./projects.json";

const control = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 hover:bg-white/20";

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const { title, gallery, category, slug } = project;
  const current = gallery[index];

  function move(step: number) {
    setIndex((i) => (i + step + gallery.length) % gallery.length);
  }

  return (
    <article>
      <button
        className="group w-full cursor-pointer text-left"
        aria-label={`Abrir galeria de ${title}`}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <Image
          {...gallery[0]}
          unoptimized
          className="w-full rounded-2xl border border-white/10 transition-colors group-hover:border-primary"
        />
        <span className="mt-4 flex items-center justify-between gap-3 text-xl font-bold tracking-tight md:text-2xl">
          {title}
          <Maximize2 size={19} className="shrink-0 group-hover:text-primary" aria-hidden />
        </span>
        <span className="mt-1 block text-sm text-copy">{category} · {gallery.length} imagens</span>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={slug}
        className="m-auto w-fit bg-transparent text-light backdrop:bg-black/90"
        onClose={() => setIndex(0)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="w-[min(92vw,1000px,110dvh)]">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h2 id={slug} className="text-lg font-bold">{title}</h2>
            <button className={control} aria-label="Fechar galeria" onClick={() => dialog.current?.close()}>
              <X size={20} />
            </button>
          </div>
          <Image {...current} unoptimized className="max-h-[68dvh] w-full rounded-lg object-contain" />
          <div className="mt-3 flex items-center justify-between gap-3">
            <button className={control} aria-label="Imagem anterior" onClick={() => move(-1)}>
              <ArrowLeft size={20} />
            </button>
            <p className="text-center text-sm text-copy" aria-live="polite">
              {index + 1} / {gallery.length} · {current.alt}
            </p>
            <button className={control} aria-label="Próxima imagem" onClick={() => move(1)}>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </dialog>
    </article>
  );
}

export default function ProjectGallery() {
  return (
    <Container className="grid gap-x-8 gap-y-12 font-satoshi md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
    </Container>
  );
}
