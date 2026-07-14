import Image from "next/image";
import { site } from "@/data/site";
import Container from "@/components/common/Container";
import SocialLink from "@/components/common/SocialLink";
import { GithubIcon, LinkedinIcon, MediumIcon, MailFillIcon } from "@/components/common/BrandIcons";
import Journey from "./Journey";

export default function About() {
  return (
    <Container className="mt-9">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <div className="relative aspect-square rotate-3 overflow-hidden rounded-2xl bg-surface">
              <Image
                src={site.photo}
                alt={site.name}
                fill
                sizes="(min-width: 1024px) 20rem, 16rem"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-text sm:text-5xl">
            {site.aboutHeading}
          </h1>
          <div className="mt-6 space-y-7 text-base text-text-muted">
            {site.aboutParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <li>
              <SocialLink href={site.social.github} label="GitHub" icon={GithubIcon} showLabel />
            </li>
            <li className="mt-4">
              <SocialLink
                href={site.social.linkedin}
                label="LinkedIn"
                icon={LinkedinIcon}
                showLabel
              />
            </li>
            <li className="mt-4">
              <SocialLink href={site.social.medium} label="Medium" icon={MediumIcon} showLabel />
            </li>
            <li className="mt-8 border-t border-border pt-8">
              <SocialLink
                href={`mailto:${site.social.email}`}
                label={site.social.email}
                icon={MailFillIcon}
                showLabel
              />
            </li>
          </ul>
        </div>
      </div>

      <Journey />
    </Container>
  );
}
