export default function PageIntro({
  title,
  intro,
}: {
  title: string;
  intro: string;
}) {
  return (
    <header className="max-w-2xl">
      <h1 className="text-4xl font-bold tracking-tight text-text sm:text-5xl">
        {title}
      </h1>
      <p className="mt-6 text-base text-text-muted">{intro}</p>
    </header>
  );
}
