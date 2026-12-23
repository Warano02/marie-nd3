import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "À propos", href: "/a-propos" },
  { label: "Bilan", href: "/bilan" },
  { label: "Programme", href: "/programme" },
  { label: "Contact", href: "/contact" },
  { label: "Mentions légales", href: "/mentions-legales" },
];

export function Footer() {
  return (
    <footer className="mt-auto px-4 py-8 text-xs text-muted-foreground sm:px-6 lg:px-16 xl:px-39.75">
      <div className="flex flex-col items-center gap-4 lg:flex-row lg:justify-center lg:gap-12">
        <div className="flex items-center gap-2">
          <Image src="/img/LOGO V EN LAIR.avif" width={34} height={40} alt="" className="h-8 w-auto grayscale" />
          <p className="italic">© 2026 Mohamadou Bassirou, Ngaoundéré 3e. Tous droits réservés.</p>
        </div>

        <nav aria-label="Liens de pied de page">
          <ul className="flex flex-wrap justify-center gap-x-3 gap-y-2">
            {links.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="hover:text-primary">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className="mt-6 border-t border-border pt-4 text-center">
        Conception et développement :{" "}
        <a href="https://linkedin.com/in/felixwarano" target="_blank" rel="noopener noreferrer" className="font-bold text-secondary hover:underline">
          Felix Warano
        </a>
      </p>
    </footer>
  );
}