import Image from "next/image";
import Link from "next/link";
import { CheckBadge } from "@/components/common/check-badge";
import { ContactForm } from "@/components/common/contact-form";

const stats = [
  {
    value: "128",
    label: "salles de classe construites ou réhabilitées dans nos écoles",
  },
  {
    value: "8",
    label: "points d’eau réalisés pour les habitants de nos quartiers",
  },
  {
    value: "11",
    label: "kilomètres de routes et de pistes aménagés dans la commune",
  },
];

const commitments = [
  "Une mairie à votre écoute, présente dans chaque quartier.",
  "Des priorités choisies avec les habitants pour répondre aux besoins du quotidien.",
  "Une gestion transparente, avec des comptes rendus réguliers sur les projets.",
];

const priorities = [
  {
    title: "Éducation et jeunesse",
    image: "/img/CHESS copie.avif",
    width: 86,
    height: 166,
  },
  {
    title: "Santé et eau potable",
    image: "/img/SUPPORTS.avif",
    width: 143,
    height: 116,
  },
  {
    title: "Routes et propreté",
    image: "/img/FORMATIONS.avif",
    width: 130,
    height: 115,
  },
];

const participation = [
  "Signalez les problèmes de votre quartier : eau, routes, éclairage, propreté.",
  "Proposez vos idées pour les écoles, la santé et les marchés.",
  "Rejoignez l’équipe de campagne près de chez vous.",
];

const program = [
  {
    title: "Éducation",
    items: [
      "Des salles de classe en bon état",
      "Un appui aux élèves méritants",
    ],
  },
  {
    title: "Santé et eau",
    items: ["De nouveaux points d’eau", "Un appui aux centres de santé"],
  },
  {
    title: "Infrastructures",
    items: ["L’entretien des routes et des pistes", "Plus d’éclairage public"],
  },
  {
    title: "Économie",
    items: ["Des marchés mieux équipés", "Un soutien aux jeunes et aux femmes"],
  },
];

const principles = [
  "Écouter les habitants avant de décider",
  "Rendre compte de l’avancement des projets",
  "Servir tous les quartiers avec équité",
  "Gérer les ressources avec rigueur",
];

const initiatives = [
  {
    title: "Rencontres de quartier",
    detail: "pour échanger directement avec les habitants",
  },
  {
    title: "Consultation citoyenne",
    detail: "pour recueillir vos propositions",
  },
  { title: "Équipe de campagne", detail: "ouverte à tous les volontaires" },
];

const reasons = [
  "Vous voulez une commune qui poursuit son développement dans tous les quartiers.",
  "Vous souhaitez un maire accessible, qui écoute et associe les habitants aux décisions.",
  "Vous attendez des actions concrètes pour votre quotidien.",
];

const testimonials = [
  {
    quote: " Le maire prend le temps d’écouter les habitants. J’apprécie sa disponibilité et son sens du service.",
    name: "Wolla Welcome",
    role: "Officier d’état civil",
  },
  {
    quote: " Je souhaite une commune qui mise sur sa jeunesse, et je soutiens un maire attentif à l’éducation.",
    name: "Abdourahman Abbo",
    role: "Étudiant",
  },
  {
    quote: " Une commune moderne a besoin d’une vision claire. Je soutiens Mohamadou Bassirou pour continuer à avancer.",
    name: "Felix Warano",
    role: "Développeur web",
  },
];
export default function HomePage() {
  return (
    <main>
      <section className="px-4 py-8 sm:px-6 lg:px-16 lg:py-10 xl:px-39.75">
        <h1 className="text-3xl font-extrabold leading-snug sm:text-4xl sm:leading-snug xl:text-5xl xl:leading-snug">
          <span className="block">
            Ensemble pour <span className="highlight">Ngaoundéré 3e</span>
          </span>
          <span className="block">
            <span className="highlight">une commune</span>
          </span>
          <span className="block">
            qui <span className="highlight">avance avec vous</span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-0">
          <div className="relative z-10 flex flex-col items-start gap-4 lg:w-2/5">
            <p>
              Écoles, santé, marchés, routes : votre quotidien se construit ici,
              dans nos quartiers.
            </p>
            <p>
              Proximité, écoute et action sont les piliers de notre engagement.
            </p>
            <p className="font-bold">
              Le 7 février 2027, poursuivons ensemble le travail engagé.
            </p>
            <Link
              href="/programme"
              className="mt-4 rounded-full bg-primary px-7 py-2.5 text-sm uppercase text-primary-foreground hover:opacity-90 lg:text-base"
            >
              Découvrir le programme
            </Link>
          </div>

          <Image
            src="/img/HOME NEW copie.avif"
            width={1522}
            height={735}
            alt="Illustration d’un rassemblement de campagne électorale"
            sizes="(min-width: 1024px) 65vw, 100vw"
            className="h-auto w-full lg:ml-[-5%] lg:w-[65%]"
          />
        </div>
      </section>

      <section className="bg-muted px-4 py-12 text-center sm:px-6 lg:px-16 xl:px-39.75">
        <h2 className="text-3xl font-extrabold xl:text-4xl">
          Le bilan en chiffres.
        </h2>
        <ul className="mx-auto mt-10 grid max-w-4xl gap-10 md:grid-cols-3">
          {stats.map(({ value, label }) => (
            <li key={label}>
              <p className="text-4xl font-extrabold">
                <span className="text-secondary">+</span> de {value}
              </p>
              <p className="mx-auto mt-2 max-w-64">{label}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-16 xl:px-39.75">
        <div className="mx-auto w-fit">
          <h2 className="text-center text-3xl font-extrabold xl:text-4xl">
            Continuons ensemble.
          </h2>
          <p className="text-right italic">(quartier par quartier)</p>
        </div>

        <ul className="mx-auto mt-12 flex w-fit flex-col gap-5">
          {commitments.map((commitment) => (
            <li key={commitment} className="flex items-center gap-4 font-bold">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  aria-hidden="true"
                  className="size-6"
                >
                  <path d="M4 13l5 5L20 7" />
                </svg>
              </span>
              {commitment}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
        <h2 className="mx-auto max-w-xl text-center text-2xl font-extrabold xl:text-3xl">
          Votre voix compte pour construire Ngaoundéré 3e.
        </h2>

        <div className="mx-auto mt-10 grid max-w-3xl items-center gap-8 md:grid-cols-2">
          <div className="flex flex-col items-start gap-4 text-sm">
            <p>Un bon programme se construit avec les habitants.</p>
            <p>
              Partagez vos besoins et vos propositions, quartier par quartier.
            </p>
            <ul className="flex flex-col gap-3">
              {participation.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="font-bold text-secondary">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 rounded-full bg-primary px-7 py-2.5 uppercase text-primary-foreground hover:opacity-90"
            >
              Donner mon avis
            </Link>
          </div>

          <Image
            src="/img/logiciel_campagne_électorale.avif"
            width={448}
            height={635}
            alt="Illustration d’une carte de quartiers sur un ordinateur"
            className="mx-auto h-auto w-full max-w-sm"
          />
        </div>
      </section>
      <section className="px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
        <h2 className="mx-auto max-w-xl text-center text-2xl font-extrabold xl:text-3xl">
          Un maire proche de vous, engagé pour Ngaoundéré 3e.
        </h2>

        <div className="mx-auto mt-10 grid max-w-3xl items-center gap-8 md:grid-cols-2">
          <Image
            src="/img/ILLUS 2bis copie.avif"
            width={483}
            height={351}
            alt="Illustration d’un élu"
            className="mx-auto h-auto w-full max-w-sm"
          />

          <div className="flex flex-col items-start gap-4 text-sm">
            <p>
              Diriger une commune, c’est écouter, décider et rendre des comptes.
            </p>
            <p>
              Découvrez le parcours de Mohamadou Bassirou, sa vision pour
              Ngaoundéré 3e et les valeurs qui guident son action.
            </p>
            <Link
              href="/a-propos"
              className="self-end rounded-full bg-primary px-5 py-2 text-xs uppercase text-primary-foreground hover:opacity-90"
            >
              À propos du maire
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-12 text-center sm:px-6 lg:px-16 xl:px-39.75">
        <h2 className="mx-auto max-w-xl text-2xl font-extrabold xl:text-3xl">
          Des priorités claires, au service de votre quotidien.
        </h2>

        <ul className="mx-auto mt-12 grid max-w-md gap-6 sm:grid-cols-3">
          {priorities.map(({ title, image, width, height }) => (
            <li
              key={title}
              className="flex flex-col items-center gap-5 rounded-lg bg-background px-3 py-6"
            >
              <div className="flex h-28 items-center">
                <Image
                  src={image}
                  width={width}
                  height={height}
                  alt=""
                  className="max-h-28 w-auto"
                />
              </div>
              <h3 className="font-bold text-secondary">{title}</h3>
            </li>
          ))}
        </ul>

        <Link
          href="/bilan"
          className="mt-10 inline-block rounded-full bg-primary px-5 py-2 text-xs uppercase text-primary-foreground hover:opacity-90"
        >
          Voir le bilan
        </Link>

        <div className="mx-auto mt-12 flex max-w-2xl flex-col items-center gap-5 bg-secondary p-5 text-left text-secondary-foreground md:flex-row md:justify-between">
          <div className="flex flex-col items-start gap-3">
            <h3 className="bg-background px-2 font-extrabold uppercase text-secondary">
              Construisons le programme ensemble
            </h3>
            <ul className="text-sm italic">
              <li>✓ Dites-nous les besoins de votre quartier</li>
              <li>✓ Donnez votre avis sur nos propositions</li>
              <li>✓ Participez à la construction du programme</li>
            </ul>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-full bg-primary px-5 py-2 text-xs uppercase text-primary-foreground hover:opacity-90"
          >
            Participer
          </Link>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
        <h2 className="mx-auto max-w-xl text-center text-2xl font-extrabold xl:text-3xl">
          Un programme concret, pour tous les quartiers.
        </h2>
        <p className="mt-4 text-center text-sm italic">
          Vos propositions sont les bienvenues
        </p>

        <ul className="mx-auto mt-8 grid max-w-3xl items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {program.map(({ title, items }) => (
            <li
              key={title}
              className="overflow-hidden rounded-lg border border-border shadow-sm"
            >
              <h3 className="bg-secondary p-4 text-secondary-foreground">
                Axe{" "}
                <span className="block font-extrabold uppercase">{title}</span>
              </h3>
              <div className="flex flex-col items-center gap-4 p-4">
                <Link
                  href="/programme"
                  className="rounded-full border border-primary px-5 py-1.5 text-xs uppercase text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Découvrir
                </Link>
                <ul className="flex flex-col gap-3 self-start text-xs">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
        <div className="mx-auto max-w-xl">
          <h2 className="text-center text-lg font-extrabold">
            <span className="highlight">Nos principes :</span>
          </h2>
          <ul className="mt-6 grid gap-6 text-sm font-bold sm:grid-cols-2">
            {principles.map((principle) => (
              <li key={principle} className="flex items-center gap-3">
                <CheckBadge />
                {principle}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-center text-lg font-extrabold">
            <span className="highlight">Et aussi :</span>
          </h2>
          <ul className="mt-6 flex list-disc flex-col gap-4 pl-5 text-sm">
            {initiatives.map(({ title, detail }) => (
              <li key={title}>
                <strong>{title}</strong> <em>{detail}</em>
              </li>
            ))}
          </ul>

          <Image
            src="/img/ILLUS TARIFS copie.avif"
            width={564}
            height={309}
            alt=""
            className="mt-6 ml-auto h-auto w-full max-w-sm"
          />
        </div>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
        <h2 className="mx-auto max-w-md text-center text-xl font-extrabold xl:text-2xl">
          Soutenez Mohamadou Bassirou si :
        </h2>

        <ul className="mx-auto mt-8 flex max-w-md flex-col gap-6 text-sm font-bold">
          {reasons.map((reason) => (
            <li key={reason} className="flex items-center gap-3">
              <CheckBadge />
              {reason}
            </li>
          ))}
        </ul>

        <ul className="mx-auto mt-10 grid max-w-2xl items-start gap-8 md:grid-cols-3">
          {testimonials.map(({ quote, name, role }) => (
            <li key={quote} className="rounded-md bg-background p-4 text-xs">
              <span
                aria-hidden="true"
                className="block text-center text-5xl font-extrabold leading-none text-secondary"
              >
                “
              </span>
              <figure>
                <blockquote>{quote}</blockquote>
                <figcaption className="mt-4 border-t border-border pt-4">
                  <span className="block font-bold text-secondary">{name}</span>
                  <em>{role}</em>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
      <section className="px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
        <div className="mx-auto max-w-xl">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <h2 className="max-w-60 text-xl font-extrabold ">
              Une commune se construit à plusieurs : avançons ensemble.
            </h2>
            <Image
              src="/img/CONTACT copie.avif"
              width={368}
              height={380}
              alt=""
              className="h-auto w-44"
            />
          </div>

          <p className="my-6 text-sm">
            Écrivez-nous à <strong>carineteoi@gmail.com</strong> ou
            remplissez le formulaire ci-dessous :
          </p>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
