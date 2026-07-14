import { skillCategories } from "@/data/skills";
import Container from "@/components/common/Container";
import PageIntro from "@/components/common/PageIntro";
import { Card, CardTitle, CardDescription } from "@/components/common/Card";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-y-8 md:grid-cols-4">
      <div className="md:col-span-3">{children}</div>
      <div className="mt-2 text-sm text-text-faint">{title}</div>
    </div>
  );
}

export default function Skills() {
  return (
    <Container className="mt-9">
      <PageIntro
        title="Where I focus"
        intro="I'm an aspiring AI Engineer still early in my journey — here's where my curiosity and hands-on work are currently pointed."
      />

      <div className="mt-16 space-y-20">
        {skillCategories.map((category) => (
          <Section key={category.category} title={category.category}>
            <ul role="list" className="space-y-16">
              {category.items.map((item) => (
                <Card as="li" key={item.title}>
                  <CardTitle as="h3">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </Card>
              ))}
            </ul>
          </Section>
        ))}
      </div>
    </Container>
  );
}
