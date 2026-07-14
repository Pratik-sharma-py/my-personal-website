export type SkillItem = {
  title: string;
  description: string;
};

export type SkillCategory = {
  category: string;
  items: SkillItem[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Core focus",
    items: [
      {
        title: "Machine Learning",
        description:
          "Building end-to-end ML systems — from data collection and preprocessing to model development, evaluation, and deployment.",
      },
      {
        title: "Computer Vision",
        description:
          "Currently applying deep learning to recognize and understand real-world images, like identifying heritage sites for HeritageNet.",
      },
      {
        title: "Large Language Models",
        description:
          "Learning how LLMs work under the hood and how to build useful applications on top of them.",
      },
      {
        title: "AI Agents",
        description:
          "Exploring how autonomous agents can plan, use tools, and carry out multi-step tasks.",
      },
    ],
  },
  {
    category: "Exploring",
    items: [
      {
        title: "Recommendation Systems",
        description:
          "Studying how systems learn preferences and surface relevant results at scale.",
      },
      {
        title: "Robotics",
        description:
          "Interested in the intersection of perception and physical systems — where AI meets the real world.",
      },
    ],
  },
  {
    category: "How I work",
    items: [
      {
        title: "Data Preprocessing",
        description:
          "Cleaning, structuring, and preparing raw data so models can actually learn from it.",
      },
      {
        title: "Model Deployment",
        description:
          "Taking a trained model beyond a notebook and into something people can actually use.",
      },
    ],
  },
];
