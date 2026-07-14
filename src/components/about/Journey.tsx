import { thinknitiRoles, education } from "@/data/journey";

function TimelineList({ items }: { items: { title: string; place: string }[] }) {
  return (
    <ol className="space-y-4 border-l-2 border-border pl-6">
      {items.map((item) => (
        <li key={item.title} className="relative">
          <span
            className="absolute top-1.5 -left-7.5 h-3 w-3 rounded-full border-2 border-surface bg-primary"
            aria-hidden
          />
          <p className="font-semibold">{item.title}</p>
          <p className="text-sm font-medium text-primary">{item.place}</p>
        </li>
      ))}
    </ol>
  );
}

export default function Journey() {
  return (
    <div className="mt-24 grid gap-12 border-t border-border pt-16 sm:grid-cols-2">
      <div>
        <h3 className="mb-6 text-sm font-semibold text-text">Path at THINKniti</h3>
        <TimelineList items={thinknitiRoles} />
      </div>
      <div>
        <h3 className="mb-6 text-sm font-semibold text-text">Education</h3>
        <TimelineList items={education} />
      </div>
    </div>
  );
}
