import Link from "next/link";
import { site } from "@/content/site";

const LINKS = [
  { href: "/#profile", label: "Profile" },
  { href: "/#quests", label: "Quests" },
  { href: "/#trophies", label: "Trophies" },
  { href: "/#stats", label: "Stats" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b-4 border-ink bg-paper">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3"
      >
        <Link href="/" className="font-pixel text-xs hover:text-pink">
          {site.shortName}
        </Link>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 font-pixel text-[0.6rem] uppercase">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-pink hover:underline underline-offset-4">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
