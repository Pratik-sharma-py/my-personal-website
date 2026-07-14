import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type AsProp<T extends React.ElementType> = { as?: T };

export function Card<T extends React.ElementType = "div">({
  as,
  className,
  children,
}: AsProp<T> & { className?: string; children: React.ReactNode }) {
  const Component = as || "div";
  return (
    <Component className={cn("group relative flex flex-col items-start", className)}>
      {children}
    </Component>
  );
}

export function CardLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="absolute -inset-x-4 -inset-y-6 z-0 scale-95 rounded-2xl bg-surface opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6" />
      <Link href={href}>
        <span className="absolute -inset-x-4 -inset-y-6 z-20 sm:-inset-x-6 sm:rounded-2xl" />
        <span className="relative z-10">{children}</span>
      </Link>
    </>
  );
}

export function CardTitle<T extends React.ElementType = "h2">({
  as,
  href,
  children,
}: AsProp<T> & { href?: string; children: React.ReactNode }) {
  const Component = as || "h2";
  return (
    <Component className="text-base font-semibold tracking-tight text-text">
      {href ? <CardLink href={href}>{children}</CardLink> : children}
    </Component>
  );
}

export function CardDescription({ children }: { children: React.ReactNode }) {
  return <p className="relative z-10 mt-2 text-sm text-text-muted">{children}</p>;
}

export function CardCta({ children }: { children: React.ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 mt-4 flex items-center text-sm font-medium text-primary"
    >
      {children}
      <ChevronRight className="ml-1 h-4 w-4 stroke-current" />
    </div>
  );
}

export function CardEyebrow<T extends React.ElementType = "p">({
  as,
  decorate = false,
  className,
  children,
}: AsProp<T> & {
  decorate?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const Component = as || "p";
  return (
    <Component
      className={cn(
        "relative z-10 order-first mb-3 flex items-center text-sm text-text-faint",
        decorate && "pl-3.5",
        className
      )}
    >
      {decorate && (
        <span className="absolute inset-y-0 left-0 flex items-center" aria-hidden="true">
          <span className="h-4 w-0.5 rounded-full bg-border" />
        </span>
      )}
      {children}
    </Component>
  );
}
