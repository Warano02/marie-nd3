import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/common/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Écrivez à l’équipe de campagne de Mohamadou Bassirou à Ngaoundéré 3e.",
};

const contacts = [
  { title: "E-mail", detail: "carineteoi@gmail.com" },
  { title: "Téléphone et WhatsApp", detail: "+237 689895250" },
  { title: "Permanence de campagne", detail: "Ngaoundéré 3e" },
];

export default function ContactPage() {
  return (
    <main>
      <section className="px-4 py-8 sm:px-6 lg:px-16 lg:py-10 xl:px-39.75">
        <h1 className="text-3xl font-extrabold leading-snug sm:text-4xl sm:leading-snug xl:text-5xl xl:leading-snug">
          <span className="highlight">Parlons</span> de votre quartier
        </h1>
        <p className="mt-6 max-w-xl">
          Un problème à signaler, une idée à proposer ou l’envie de rejoindre
          l’équipe ? Écrivez-nous.
        </p>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
        <ul className="mx-auto grid max-w-3xl gap-6 text-center md:grid-cols-3">
          {contacts.map(({ title, detail }) => (
            <li key={title} className="rounded-lg bg-background px-4 py-6">
              <h2 className="font-bold text-secondary">{title}</h2>
              <p className="mt-2 wrap-break-word text-sm">{detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-16 xl:px-39.75">
        <div className="mx-auto max-w-xl">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <h2 className="max-w-60 text-xl font-extrabold">
              Envoyez-nous votre message.
            </h2>
            <Image
              src="/img/CONTACT copie.avif"
              width={368}
              height={380}
              alt=""
              className="h-auto w-44"
            />
          </div>

          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}