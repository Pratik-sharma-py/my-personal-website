import { Mail } from "lucide-react";
import { LinkButton } from "@/components/common/Button";

export default function ContactTeaserCard() {
  return (
    <div className="rounded-2xl border border-border p-6">
      <h2 className="flex text-sm font-semibold text-text">
        <Mail className="h-6 w-6 flex-none" strokeWidth={1.5} />
        <span className="ml-3">Let&apos;s talk</span>
      </h2>
      <p className="mt-2 text-sm text-text-muted">
        Have a question, an idea, or an opportunity? I&apos;d love to hear
        from you.
      </p>
      <LinkButton href="/contact" className="mt-6 w-full">
        Get in touch
      </LinkButton>
    </div>
  );
}
