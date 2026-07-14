import { site } from "@/data/site";
import Container from "@/components/common/Container";
import PageIntro from "@/components/common/PageIntro";
import {
  GithubIcon,
  LinkedinIcon,
  MediumIcon,
  MailFillIcon,
} from "@/components/common/BrandIcons";

const channels = [
  {
    label: "Email",
    value: site.social.email,
    href: `mailto:${site.social.email}`,
    icon: MailFillIcon,
  },
  {
    label: "GitHub",
    value: "Pratik-sharma-py",
    href: site.social.github,
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    value: "pratik-sharma",
    href: site.social.linkedin,
    icon: LinkedinIcon,
  },
  {
    label: "Medium",
    value: "@pratikacharya527",
    href: site.social.medium,
    icon: MediumIcon,
  },
];

export default function Contact() {
  return (
    <Container className="mt-9">
      <PageIntro
        title="Get in touch"
        intro="Have a question, an idea, or an opportunity? I'd love to hear from you — reach out through any of these."
      />
      <div className="mt-16 max-w-xl divide-y divide-border rounded-2xl border border-border">
        {channels.map((channel) => (
          <a
            key={channel.label}
            href={channel.href}
            target={channel.href.startsWith("http") ? "_blank" : undefined}
            rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="group flex items-center gap-4 p-5 transition hover:bg-bg"
          >
            <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-border">
              <channel.icon className="h-5 w-5 fill-text-muted transition group-hover:fill-primary" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-text">
                {channel.label}
              </span>
              <span className="block text-sm text-text-muted">{channel.value}</span>
            </span>
          </a>
        ))}
      </div>
    </Container>
  );
}
