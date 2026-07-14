import Link from "next/link";
import { cn } from "@/lib/utils";

const variantClasses = {
  primary: "bg-text text-bg hover:opacity-80",
  outline: "border border-border text-text hover:bg-surface",
};

type Variant = keyof typeof variantClasses;

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-semibold outline-offset-2 transition active:transition-none disabled:opacity-50 disabled:pointer-events-none";

export function LinkButton({
  href,
  external,
  variant = "primary",
  className,
  children,
}: {
  href: string;
  external?: boolean;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  const classes = cn(baseClasses, variantClasses[variant], className);
  const isExternalLike =
    external || /^(https?:|mailto:|tel:)/.test(href) || href === "#";

  if (isExternalLike) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export default function Button({
  variant = "primary",
  className,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
}) {
  return (
    <button
      className={cn(baseClasses, variantClasses[variant], className)}
      {...rest}
    >
      {children}
    </button>
  );
}
