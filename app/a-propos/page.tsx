import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckBadge } from "@/components/common/check-badge";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Le parcours, la vision et les valeurs de Mohamadou Bassirou, maire de Ngaoundéré 3e.",
};

const journey = [
  {
    period: "Les racines",
    title: "Un enfant de la région",
    detail:
      "Attaché à sa terre, il connaît les réalités des familles et des quartiers.",
  },
  {
    period: "La formation",
    title: "Apprendre pour servir",
    detail:
      "Son parcours lui a transmis le goût du travail bien fait et le sens des responsabilités.",
  },
  {
    period: "L’engagement",
    title: "Au service des autres",
    detail:
      "Il a choisi de s’engager pour répondre concrètement aux attentes des habitants.",
  },
  {
    period: "Le mandat",
    title: "À la tête de la commune",
    detail:
      "Comme maire, il travaille avec son équipe au développement de Ngaoundéré 3e.",
  },
];

const values = [
  {
    title: "Proximité",
    detail: "Être présent dans les quartiers et rester accessible à chacun.",
  },
  {
    title: "Écoute",
    detail: "Entendre les habitants avant de choisir les priorités.",
  },
  {
    title: "Action",
    detail: "Transformer les besoins du quotidien en projets concrets.",
  },
  {
    title: "Transparence",
    detail: "Rendre compte de ce qui est fait et de ce qui reste à faire.",
  },
];

const buttonClass =
  "rounded-full bg-primary px-7 py-2.5 text-sm uppercase text-primary-foreground hover:opacity-90";

const vision = [
  {
    title: "Une jeunesse préparée",
    detail: "Des écoles mieux équipées et un appui à la formation des jeunes.",
  },
  {
    title: "Des services proches de vous",
    detail: "Un meilleur accès à l’eau et aux soins dans les quartiers.",
  },
  {
    title: "Une commune bien reliée",
    detail: "Des routes entretenues et des marchés plus faciles d’accès.",
  },
];

const team = [
  {
    name: "Wola Welcome",
    role: "Direction de campagne",
    photo: "/img/equipe/1771854171518.png",
  },
  {
    name: "Cameroun Tranquile",
    role: "Mobilisation des quartiers",
    photo: "/img/equipe/1771854171518.png",
  },
  {
    name: "Felix Warano",
    role: "Communication",
    photo: "/img/equipe/1771854171518.png",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="px-4 py-8 sm:px-6 lg:px-16 lg:py-10 xl:px-39.75">
        <h1 className="text-3xl font-extrabold leading-snug sm:text-4xl sm:leading-snug xl:text-5xl xl:leading-snug">
          <span className="highlight">Un maire d’ici,</span>
          <br />
          au service de <span className="highlight">Ngaoundéré 3e</span>
        </h1>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <p className="font-bold">Je suis Mohamadou Bassirou.</p>
            <p>
              Ngaoundéré 3e est au cœur de mon engagement. Je veux y poursuivre
              le travail pour des écoles, des services et des routes à la
              hauteur de vos attentes.
            </p>
            <p>
              Diriger une commune, c’est écouter, décider et rendre des comptes.
              C’est l’engagement que je veux poursuivre avec vous.
            </p>
          </div>

          <Image
            src="/img/ILLUS 2bis copie.avif"
            width={483}
            height={351}
            alt="Illustration d’un élu"
            className="mx-auto h-auto w-full max-w-md"
            priority
          />
        </div>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
        <h2 className="text-center text-3xl font-extrabold xl:text-4xl">
          Son parcours.
        </h2>

        <ol className="mx-auto mt-10 flex max-w-2xl flex-col gap-8 border-l-2 border-secondary pl-6">
          {journey.map(({ period, title, detail }) => (
            <li key={title}>
              <p className="font-extrabold text-secondary">{period}</p>
              <h3 className="font-bold">{title}</h3>
              <p className="text-sm">{detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
        <h2 className="text-center text-2xl font-extrabold xl:text-3xl">
          Les valeurs qui guident son action.
        </h2>

        <ul className="mx-auto mt-10 grid max-w-3xl gap-8 sm:grid-cols-2">
          {values.map(({ title, detail }) => (
            <li key={title} className="flex gap-3">
              <CheckBadge />
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="text-sm">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-muted px-4 py-12 text-center sm:px-6 lg:px-16 xl:px-39.75">
        <h2 className="text-2xl font-extrabold xl:text-3xl">
          Ma vision pour Ngaoundéré 3e.
        </h2>

        <ul className="mx-auto mt-10 grid max-w-3xl gap-6 md:grid-cols-3">
          {vision.map(({ title, detail }) => (
            <li key={title} className="rounded-lg bg-background px-4 py-6">
              <h3 className="font-bold text-secondary">{title}</h3>
              <p className="mt-3 text-sm">{detail}</p>
            </li>
          ))}
        </ul>

        <Link href="/programme" className={`mt-10 inline-block ${buttonClass}`}>
          Découvrir le programme
        </Link>
      </section>

      <section className="px-4 py-12 text-center sm:px-6 lg:px-16 xl:px-39.75">
        <h2 className="text-2xl font-extrabold xl:text-3xl">
          Une équipe à vos côtés.
        </h2>
        <p className="mt-4 text-sm italic">
          Voici quelques-uns des membres de notre équipe de campagne.
        </p>

        <ul className="mx-auto mt-10 grid max-w-3xl gap-8 sm:grid-cols-3">
          {team.map(({ name, role, photo }) => (
            <li key={photo} className="flex flex-col items-center">
              <Image
                src={photo}
                width={160}
                height={160}
                alt={name}
                className="size-40 rounded-full object-cover"
              />
              <h3 className="mt-4 font-bold">{name}</h3>
              <p className="text-sm text-secondary">{role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-muted px-4 py-12 text-center sm:px-6 lg:px-16 xl:px-39.75">
        <h2 className="mx-auto max-w-xl text-2xl font-extrabold xl:text-3xl">
          Jugez sur les actes, construisons la suite ensemble.
        </h2>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/bilan" className={buttonClass}>
            Voir le bilan
          </Link>
          <Link href="/contact" className={buttonClass}>
            Donner mon avis
          </Link>
        </div>
      </section>
    </main>
  );
}
