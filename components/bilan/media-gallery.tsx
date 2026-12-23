"use client";

import Image from "next/image";
import { useRef, useState, type ComponentProps } from "react";

export type Media =
  | { type: "image"; src: string; title: string }
  | { type: "video"; src: string; poster: string; title: string };

const arrow = "absolute top-1/2 z-10 -translate-y-1/2 p-3 text-5xl";

export function MediaGallery({ title, items }: { title: string; items: Media[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? null : items[activeIndex];

  const open = (index: number) => {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  const move = (step: number) =>
    setActiveIndex((current) => (current === null ? null : (current + step + items.length) % items.length));

  const handleKeyDown: ComponentProps<"dialog">["onKeyDown"] = (event) => {
    if (event.target instanceof HTMLVideoElement) return;
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
      <h2 className="mb-10 text-2xl font-extrabold xl:text-4xl">
        <span aria-hidden="true" className="text-secondary">
          _{" "}
        </span>
        {title}
      </h2>

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {items.map((item, index) => (
          <li key={item.src}>
            <button
              type="button"
              onClick={() => open(index)}
              aria-label={`Ouvrir : ${item.title}`}
              className="relative block aspect-square w-full cursor-pointer overflow-hidden"
            >
              <Image
                src={item.type === "video" ? item.poster : item.src}
                alt={item.title}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
              {item.type === "video" && (
                <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                  <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    ▶
                  </span>
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setActiveIndex(null)}
        onKeyDown={handleKeyDown}
        onClick={(event) => event.target === event.currentTarget && close()}
        aria-label={active?.title}
        className="m-0 h-dvh max-h-none w-screen max-w-none flex-col items-center justify-center gap-4 bg-foreground/95 px-4 py-16 text-background open:flex"
      >
        {active && (
          <>
            <button type="button" onClick={close} aria-label="Fermer" className="absolute top-3 right-4 p-2 text-4xl">
              ×
            </button>
            <button type="button" onClick={() => move(-1)} aria-label="Média précédent" className={`${arrow} left-2`}>
              ‹
            </button>

            {active.type === "video" ? (
              <video key={active.src} src={active.src} poster={active.poster} controls autoPlay playsInline className="max-h-[75dvh] w-full max-w-4xl" />
            ) : (
              <div className="relative h-[75dvh] w-full max-w-5xl">
                <Image src={active.src} alt={active.title} fill sizes="100vw" className="object-contain" />
              </div>
            )}

            <p className="text-center">{active.title}</p>
            <button type="button" onClick={() => move(1)} aria-label="Média suivant" className={`${arrow} right-2`}>
              ›
            </button>
          </>
        )}
      </dialog>
    </section>
  );
}