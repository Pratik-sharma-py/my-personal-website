import { MediumIcon } from "@/components/common/BrandIcons";
import { blogPosts } from "@/data/blog";
import { site } from "@/data/site";
import Container from "@/components/common/Container";
import PageIntro from "@/components/common/PageIntro";
import { LinkButton } from "@/components/common/Button";
import { Card, CardTitle, CardEyebrow, CardDescription, CardCta } from "@/components/common/Card";

export const metadata = {
  title: "Blog — Pratik Sharma",
  description: "Notes on AI, machine learning, and building THINKniti.",
};

export default function BlogPage() {
  return (
    <Container className="mt-9">
      <PageIntro
        title="Writing on AI, ML, and building THINKniti"
        intro="Notes and lessons from building AI projects and leading a youth-led organization."
      />

      <div className="mt-16">
        {blogPosts.length === 0 ? (
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 rounded-2xl border border-dashed border-border py-20 text-center">
            <MediumIcon className="h-10 w-10 text-text-faint" />
            <p className="font-semibold text-text">I write on Medium</p>
            <p className="max-w-sm text-sm text-text-muted">
              I publish my notes on AI, machine learning, and building
              THINKniti over on Medium.
            </p>
            <LinkButton href={site.social.medium} external className="mt-2">
              Read on Medium
            </LinkButton>
          </div>
        ) : (
          <div className="mx-auto flex max-w-2xl flex-col space-y-16">
            {blogPosts.map((post) => (
              <Card as="article" key={post.slug}>
                <CardTitle href={`/blog/${post.slug}`}>{post.title}</CardTitle>
                <CardEyebrow as="time" decorate>
                  {post.date}
                </CardEyebrow>
                <CardDescription>{post.excerpt}</CardDescription>
                <CardCta>Read post</CardCta>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Container>
  );
}
