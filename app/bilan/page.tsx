import type { Metadata } from "next";
import Image from "next/image";
import { MediaGallery, type Media } from "@/components/bilan/media-gallery";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bilan",
  description:
    "Les réalisations du maire Mohamadou Bassirou à Ngaoundéré 3e : projets, quartiers et années.",
  alternates: {
    canonical: "/bilan",
  },
};

const inaugurations: Media[] = [
  {
    type: "image",
    src: "/img/realisations copie.avif",
    title: "Nouvel hôtel de ville, 2026",
  },
  {
    type: "image",
    src: "/img/realisations copie.avif",
    title: "Cité municipale, 2026",
  },
  {
    type: "image",
    src: "/img/realisations copie.avif",
    title: "Mini-cité universitaire, 2026",
  },
  {
    type: "image",
    src: "/img/realisations copie.avif",
    title: "Cérémonie d’inauguration",
  },
  {
    type: "image",
    src: "/img/realisations copie.avif",
    title: "Nouvel hôtel de ville, 2026",
  },
  {
    type: "image",
    src: "/img/realisations copie.avif",
    title: "Cité municipale, 2026",
  },
  {
    type: "image",
    src: "/img/realisations copie.avif",
    title: "Mini-cité universitaire, 2026",
  },
  {
    type: "image",
    src: "/img/realisations copie.avif",
    title: "Cérémonie d’inauguration",
  },
];

export default function AchievementsPage() {
  return (
    <main>
      <section className="px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="flex flex-col gap-4 md:max-w-md">
            <h1 className="mb-4 text-4xl font-extrabold xl:text-5xl">
              Bilan :
            </h1>
            <p>
              Vous trouverez ci-dessous un aperçu des projets menés dans la
              commune de Ngaoundéré 3e : écoles, équipements, infrastructures et
              actions de proximité.
            </p>
            <p>
              N’hésitez pas à nous contacter pour toute demande d’information
              supplémentaire.
            </p>
          </div>

          <Image
            src="/img/realisations copie.avif"
            width={430}
            height={425}
            alt=""
            className="h-auto w-full max-w-72"
          />
        </div>
      </section>

      <MediaGallery title="Inaugurations 2026" items={inaugurations} />
      <MediaGallery title="Inaugurations 2026" items={inaugurations} />
      <MediaGallery title="Inaugurations 2026" items={inaugurations} />

      <div className="flex justify-center px-4 pt-6 pb-16">
        <Link
          href="/"
          className="rounded-full bg-primary px-6 py-2.5 text-sm uppercase text-primary-foreground hover:opacity-90 lg:text-base"
        >
          Retour à l’accueil
        </Link>
      </div>
    </main>
  );
}
