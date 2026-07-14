import { Briefcase } from "lucide-react";
import { thinknitiRoles } from "@/data/journey";
import { LinkButton } from "@/components/common/Button";
import { site } from "@/data/site";

export default function JourneyCard() {
  return (
    <div className="rounded-2xl border border-border p-6">
      <h2 className="flex text-sm font-semibold text-text">
        <Briefcase className="h-6 w-6 flex-none" strokeWidth={1.5} />
        <span className="ml-3">Journey at THINKniti</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {thinknitiRoles.map((role) => (
          <li key={role.title} className="flex gap-4">
            <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full bg-bg text-xs font-bold text-primary ring-1 ring-border">
              PS
            </div>
            <dl className="flex flex-auto flex-wrap gap-x-2">
              <dd className="w-full flex-none text-sm font-medium text-text">
                {role.title}
              </dd>
              <dd className="text-xs text-text-faint">{role.place}</dd>
            </dl>
          </li>
        ))}
      </ol>
      <LinkButton href={site.resumeUrl} variant="outline" className="mt-6 w-full">
        Download Resume
      </LinkButton>
    </div>
  );
}
