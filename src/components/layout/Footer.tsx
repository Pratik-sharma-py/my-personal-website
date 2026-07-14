import Link from "next/link";
import { site } from "@/data/site";
import Container from "@/components/common/Container";

const routes = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Blog", href: site.social.medium, external: true },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="mt-16">
      <Container>
        <div className="border-t border-border py-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs font-medium text-text-muted">
              {routes.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  target={r.external ? "_blank" : undefined}
                  rel={r.external ? "noopener noreferrer" : undefined}
                  className="transition hover:text-primary"
                >
                  {r.label}
                </Link>
              ))}
            </div>
            <p className="text-xs text-text-faint">
              &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
