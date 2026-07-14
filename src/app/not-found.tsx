import Link from "next/link";
import Container from "@/components/common/Container";
import { LinkButton } from "@/components/common/Button";

export default function NotFound() {
  return (
    <Container className="mt-9">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 py-24 text-center">
        <p className="text-sm font-semibold text-primary">404</p>
        <h1 className="text-3xl font-bold tracking-tight text-text">
          Page not found
        </h1>
        <p className="max-w-sm text-text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-2 flex items-center gap-6">
          <LinkButton href="/">Back home</LinkButton>
          <Link href="/blog" className="text-sm font-medium text-text-muted hover:text-primary">
            Or visit the blog
          </Link>
        </div>
      </div>
    </Container>
  );
}
