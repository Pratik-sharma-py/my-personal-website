import type { ComponentType } from "react";
import { cn } from "@/lib/utils";

export default function SocialLink({
  href,
  label,
  icon: Icon,
  className,
  showLabel = false,
}: {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  className?: string;
  showLabel?: boolean;
}) {
  return (
    <a
      href={href}
      aria-label={showLabel ? undefined : label}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={cn(
        "group flex text-sm font-medium text-text-muted transition hover:text-primary",
        className
      )}
    >
      <Icon className="h-6 w-6 flex-none fill-text-faint transition group-hover:fill-primary" />
      {showLabel && <span className="ml-4">{label}</span>}
    </a>
  );
}
