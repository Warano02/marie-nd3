"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
const site = {
  name: "Mohamadou Bassirou, Ngaoundéré 3e",
  tagline: "Élections municipales du 7 février 2027 à Ngaoundéré 3e",
  logo: { src: "/logo.webp", width: 375, height: 110 },
} as const;
const navigation = [
  { label: "À propos", href: "/a-propos" },
  { label: "Bilan", href: "/bilan" },
  { label: "Programme", href: "/programme" },
] as const;
const contactLink = { label: "Contact", href: "/contact" } as const;
const bar = "h-0.5 w-6 bg-foreground transition";
export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);
  return (
    <header className="bg-background px-4 py-4 sm:px-6 lg:px-16 lg:py-10 xl:px-39.75">
      <div className="flex flex-wrap items-center justify-between gap-x-6">
        <Link href="/" onClick={close}>
          <Image src={site.logo.src} width={site.logo.width} height={site.logo.height} alt={site.name} className="h-auto w-40 sm:w-48 lg:w-60" priority />
        </Link>
        <button type="button" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} aria-controls="main-nav" aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"} className="flex size-11 flex-col items-center justify-center gap-1.5 lg:hidden">
          <span className={`${bar} ${isOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`${bar} ${isOpen ? "opacity-0" : ""}`} />
          <span className={`${bar} ${isOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
        <nav id="main-nav" aria-label="Navigation principale" className={`${isOpen ? "block" : "hidden"} w-full lg:block lg:w-auto`}>
          <ul className="flex flex-col items-center gap-5 py-6 lg:flex-row lg:py-0">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} onClick={close} className="text-sm font-extrabold uppercase hover:text-primary lg:text-base">
                  {label}
                </Link>
              </li>
            ))}
            <li className="w-full sm:w-auto">
              <Link href={contactLink.href} onClick={close} className="block rounded-full bg-primary px-7 py-2.5 text-center text-sm uppercase text-primary-foreground hover:opacity-90 lg:text-base">
                {contactLink.label}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <p className="mt-2 text-center text-xs italic lg:mt-3 lg:text-right lg:text-sm">{site.tagline}</p>
    </header>
  );
}