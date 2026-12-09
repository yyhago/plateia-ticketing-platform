import Image from "next/image";
import Link from "next/link";
import logo from "../../../assets/images/logo-plateia-ticketing.png";

const links = [
  { href: "/explorar", label: "Explorar" },
  { href: "/perto-de-mim", label: "Perto de mim" },
  { href: "/meus-ingressos", label: "Meus ingressos" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white pt-3">
      <nav className="mx-auto grid h-20 max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-6">
        <Link href="/" aria-label="Plateia Ticketing - início" className="justify-self-start">
          <Image src={logo} alt="Plateia Ticketing" preload className="h-20 w-auto" />
        </Link>

        <ul className="flex items-center gap-4 sm:gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-xs font-semibold uppercase tracking-wide text-neutral-800 transition-colors hover:text-orange-500 sm:text-sm"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/meu-perfil"
          aria-label="Meu perfil"
          className="flex h-10 w-10 items-center justify-center justify-self-end rounded-full bg-orange-500 text-white transition-colors hover:bg-orange-600"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
            <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5Z" />
          </svg>
        </Link>
      </nav>
      <div className="pointer-events-none absolute inset-x-0 top-full h-12 bg-gradient-to-b from-white to-transparent" />
    </header>
  );
}
