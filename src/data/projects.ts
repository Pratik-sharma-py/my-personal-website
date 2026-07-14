export type Project = {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  status: string;
  stats?: { label: string; value: string }[];
  body: string[];
};

export const projects: Project[] = [
  {
    slug: "heritagenet",
    title: "HeritageNet",
    excerpt:
      "A computer vision project that identifies local heritage sites from images, built as part of the Uunchai Summer Program.",
    tags: ["Computer Vision", "Deep Learning", "AI"],
    status: "In progress — Uunchai Summer Program",
    body: [
      "HeritageNet is a computer vision project that identifies local heritage sites from images, developed as part of the Uunchai Summer Program.",
      "The goal is to develop an AI model capable of recognizing and understanding cultural landmarks, making heritage information more accessible while exploring the real-world applications of computer vision and deep learning.",
      "The project spans the full pipeline of an applied AI system — from collecting and preparing image data of heritage sites, to training and evaluating a recognition model, to thinking through how the resulting model can actually be used to make cultural heritage more discoverable.",
    ],
  },
  {
    slug: "project-brink",
    title: "Project Brink",
    excerpt:
      "A THINKniti initiative that brought STEM education to over 4,500 students across six districts.",
    tags: ["STEM Education", "Community", "Youth Leadership"],
    status: "THINKniti initiative",
    stats: [
      { label: "Students reached", value: "4,500+" },
      { label: "Districts", value: "6" },
    ],
    body: [
      "Project Brink is one of THINKniti's flagship initiatives, built to bring STEM education to students who otherwise have limited access to it.",
      "The initiative reached over 4,500 students across six districts, introducing them to science, technology, engineering, and mathematics through hands-on, youth-led programming.",
      "As CEO & Co-Founder of THINKniti, Pratik has helped shape and scale initiatives like this one — coordinating the people, partnerships, and program design needed to take an idea from concept to impact across multiple districts.",
    ],
  },
  {
    slug: "fohorabamero",
    title: "FohorAbaMero",
    excerpt:
      "A waste management initiative designed for Kathmandu Metropolitan City.",
    tags: ["Sustainability", "Civic Tech", "Waste Management"],
    status: "THINKniti initiative",
    body: [
      "FohorAbaMero is a waste management initiative developed by THINKniti for Kathmandu Metropolitan City, aimed at tackling one of the city's most pressing civic challenges.",
      "The initiative reflects THINKniti's broader mission: using innovation, collaboration, and technology to address real community problems, not just build for the sake of building.",
    ],
  },
  {
    slug: "thinkniti",
    title: "THINKniti",
    excerpt:
      "A youth-led organization dedicated to innovation, leadership, and community development — where Pratik serves as CEO & Co-Founder.",
    tags: ["Leadership", "Organization Building", "Innovation"],
    status: "CEO & Co-Founder",
    body: [
      "THINKniti is a youth-led organization dedicated to innovation, leadership, and community development. Pratik co-founded the organization and currently serves as its CEO.",
      "Since co-founding THINKniti, Pratik has served in almost every function of the organization — starting as a Researcher, then moving through Project Manager, HR Lead, and Chief Strategy Officer, before becoming Chief Executive Officer (CEO).",
      "Under his leadership, THINKniti has driven initiatives such as Project Brink, which brought STEM education to 4,500+ students across six districts, and FohorAbaMero, a waste management initiative for Kathmandu Metropolitan City.",
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
