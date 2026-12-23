import type { Metadata } from "next";
import Image from "next/image";

import { BackHome } from "@/components/common/back-home";

export const metadata: Metadata = {
  title: "Programme",
  description:
    "Les engagements de Mohamadou Bassirou pour Ngaoundéré 3e : éducation, santé, infrastructures et économie.",
  alternates: {
    canonical: "/programme",
  },
};

const axes = [
  {
    title: "Éducation",
    problem: "[Problème constaté]",
    actions: [
      "Réhabiliter des salles de classe",
      "Appuyer les élèves méritants",
    ],
    districts: "[Quartiers concernés]",
    deadline: "[Échéance]",
  },
  {
    title: "Santé et eau",
    problem: "[Problème constaté]",
    actions: ["Créer de nouveaux points d’eau", "Appuyer les centres de santé"],
    districts: "[Quartiers concernés]",
    deadline: "[Échéance]",
  },
  {
    title: "Infrastructures",
    problem: "[Problème constaté]",
    actions: [
      "Entretenir les routes et les pistes",
      "Étendre l’éclairage public",
    ],
    districts: "[Quartiers concernés]",
    deadline: "[Échéance]",
  },
  {
    title: "Économie",
    problem: "[Problème constaté]",
    actions: ["Mieux équiper les marchés", "Soutenir les jeunes et les femmes"],
    districts: "[Quartiers concernés]",
    deadline: "[Échéance]",
  },
];

export default function ProgramPage() {
  return (
    <main>
      <section className="px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
        <div className="mx-auto max-w-md">
          <h1 className="text-2xl font-extrabold xl:text-3xl">
            Chaque quartier de Ngaoundéré 3e compte, et chaque habitant aussi.
          </h1>

          <div className="mt-8 flex flex-col gap-4 text-sm">
            <p>
              Notre commune se construit avec les femmes, les hommes et les
              jeunes qui y vivent.
            </p>
            <p>
              Notre engagement porte sur quatre priorités : l’éducation, la
              santé et l’eau, les infrastructures et l’économie locale.
            </p>
            <p>
              Ces priorités doivent répondre aux besoins du quotidien. C’est
              pourquoi nous voulons écouter vos propositions, quartier par
              quartier.
            </p>
            <p>
              Le 7 février 2027, choisissons de poursuivre le travail ensemble.
            </p>
            <p className="font-bold">#EnsemblePourNgaoundéré3</p>
          </div>

          <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:justify-between">
            <BackHome />
            <Image
              src="/img/MANIFESTE LIGHT.avif"
              width={180}
              height={175}
              alt=""
              className="h-auto w-44 self-end"
            />
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
        <h2 className="text-center text-2xl font-extrabold xl:text-3xl">
          Nos quatre axes en détail.
        </h2>

        <ul className="mx-auto mt-10 grid max-w-3xl gap-6 md:grid-cols-2">
          {axes.map(({ title, problem, actions, districts, deadline }) => (
            <li
              key={title}
              className="overflow-hidden rounded-lg bg-background shadow-sm"
            >
              <h3 className="bg-secondary p-4 font-extrabold uppercase text-secondary-foreground">
                {title}
              </h3>

              <div className="flex flex-col gap-4 p-4 text-sm">
                <p>{problem}</p>
                <ul className="list-disc pl-5">
                  {actions.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ul>
                <dl className="border-t border-border pt-4 text-xs">
                  <div className="flex gap-1">
                    <dt className="font-bold">Quartiers :</dt>
                    <dd>{districts}</dd>
                  </div>
                  <div className="flex gap-1">
                    <dt className="font-bold">Échéance :</dt>
                    <dd>{deadline}</dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
