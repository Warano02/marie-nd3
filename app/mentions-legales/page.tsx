import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Éditeur, hébergement et protection des données personnelles du site de campagne de Mohamadou Bassirou.",
};

const sections = [
  {
    title: "Éditeur du site",
    paragraphs: [
      "Ce site est édité par l’équipe de campagne de Mohamadou Bassirou, à Ngaoundéré 3e, au Cameroun.",
      "Directeur de la publication : Mohamadou Bassirou.",
      "Contact : carineteoi@gmail.com.",
    ],
  },
  {
    title: "Conception et développement",
    paragraphs: [
      "Site conçu et développé par Felix Warano, développeur web.",
      "Contact : carineteoi@gmail.com.",
    ],
    link: {
      label: "Profil LinkedIn de Felix Warano",
      href: "https://linkedin.com/in/felixwarano",
    },
  },
  {
    title: "Hébergement",
    paragraphs: [
      "Le site est hébergé par Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis.",
    ],
  },
  {
    title: "Données personnelles",
    paragraphs: [
      "Les informations saisies dans le formulaire de contact servent uniquement à traiter votre message et à vous répondre.",
      "Elles sont réservées aux membres habilités de l’équipe de campagne et aux prestataires techniques nécessaires au fonctionnement du site. Elles ne sont ni vendues ni louées.",
      "Elles sont conservées au maximum douze mois après le scrutin, puis supprimées.",
      "Conformément à la loi n° 2024/017 du 23 décembre 2024 relative à la protection des données à caractère personnel, vous pouvez demander l’accès à vos données, leur rectification ou leur suppression, ou vous opposer à leur traitement, en écrivant à carineteoi@gmail.com.",
    ],
  },
  {
    title: "Cookies",
    paragraphs: ["Ce site n’utilise pas de cookies publicitaires."],
  },
  {
    title: "Propriété intellectuelle",
    paragraphs: [
      "Les textes, photos et visuels de ce site ne peuvent pas être réutilisés sans l’autorisation de leurs titulaires.",
    ],
  },
];

export default function LegalNoticePage() {
  return (
    <main className="px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-extrabold sm:text-4xl">
          <span className="highlight">Mentions légales</span>
        </h1>

        {sections.map(({ title, paragraphs, link }) => (
          <section key={title} className="mt-10">
            <h2 className="text-xl font-extrabold">{title}</h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-sm">
                {paragraph}
              </p>
            ))}
            {link && (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm text-secondary underline"
              >
                {link.label}
              </a>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
