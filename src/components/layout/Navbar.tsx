"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import ThemeToggle from "./ThemeToggle";
import Container from "@/components/common/Container";
import Avatar from "@/components/common/Avatar";
import { cn } from "@/lib/utils";

const routes = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Blog", href: site.social.medium, external: true },
  { label: "Contact", href: "/contact" },
];

function NavItem({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = !external && pathname.startsWith(href);

  return (
    <li>
      <Link
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={cn(
          "relative block px-3 py-2 transition",
          active ? "text-primary" : "text-text-muted hover:text-primary"
        )}
      >
        {children}
        {active && (
          <span className="absolute inset-x-1 -bottom-px h-px bg-gradient-to-r from-primary/0 via-primary to-primary/0" />
        )}
      </Link>
    </li>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="pointer-events-none relative top-0 z-50 flex flex-col">
      <div className="sticky top-0 z-50 pt-6">
        <Container className="w-full">
          <div className="pointer-events-auto flex items-center justify-between rounded-full border border-border bg-surface/90 px-4 py-2.5 shadow-sm shadow-zinc-800/5 backdrop-blur-sm">
            <Link href="/" aria-label="Home">
              <Avatar initials={site.initials} src={site.photo} />
            </Link>

            <nav className="hidden md:block">
              <ul className="flex items-center gap-1 text-sm font-medium">
                {routes.map((r) => (
                  <NavItem key={r.href} href={r.href} external={r.external}>
                    {r.label}
                  </NavItem>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                aria-label="Toggle menu"
                onClick={() => setOpen((v) => !v)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-text md:hidden"
              >
                {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {open && (
            <div className="pointer-events-auto mt-2 rounded-2xl border border-border bg-surface p-4 shadow-sm shadow-zinc-800/5 md:hidden">
              <ul className="space-y-1 text-sm font-medium">
                {routes.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      target={r.external ? "_blank" : undefined}
                      rel={r.external ? "noopener noreferrer" : undefined}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-2 text-text-muted hover:bg-bg hover:text-primary"
                    >
                      {r.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </div>
    </header>
  );
}
