import { site } from "@/data/site";
import Container from "@/components/common/Container";
import { LinkButton } from "@/components/common/Button";
import SocialLink from "@/components/common/SocialLink";
import { GithubIcon, LinkedinIcon, MediumIcon, MailFillIcon } from "@/components/common/BrandIcons";

export default function Hero() {
  return (
    <Container className="mt-9">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-text sm:text-5xl">
          Hi, I&apos;m {site.name}.
        </h1>
        <p className="mt-6 text-base text-text-muted">{site.shortBio}</p>
        <div className="mt-6 flex items-center gap-6">
          <SocialLink href={site.social.github} label="GitHub" icon={GithubIcon} />
          <SocialLink href={site.social.linkedin} label="LinkedIn" icon={LinkedinIcon} />
          <SocialLink href={site.social.medium} label="Medium" icon={MediumIcon} />
          <SocialLink
            href={`mailto:${site.social.email}`}
            label="Email"
            icon={MailFillIcon}
          />
        </div>
        <div className="mt-8">
          <LinkButton href={site.resumeUrl} variant="outline">
            Download Resume
          </LinkButton>
        </div>
      </div>
    </Container>
  );
}
