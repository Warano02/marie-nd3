import Link from "next/link";

export function BackHome() {
  return (
    <Link
      href="/"
      className="rounded-full bg-primary px-6 py-2.5 text-sm uppercase text-primary-foreground hover:opacity-90 lg:text-base"
    >
      Retour à l’accueil
    </Link>
  );
}