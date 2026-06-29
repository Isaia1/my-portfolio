export type Project = {
  title: string;
  description: string;
  tags: string[];
  href: string;
  imageGradient: string;
};

export const projects: Project[] = [
  {
    title: "AI Chat Assistant",
    description:
      "A conversational interface powered by LLMs with streaming responses, chat history, and markdown support.",
    tags: ["Next.js", "TypeScript", "OpenAI", "Tailwind CSS"],
    href: "#",
    imageGradient: "from-indigo-600/40 via-purple-600/30 to-blue-600/40",
  },
  {
    title: "Task Manager",
    description:
      "A clean project tracker with drag-and-drop boards, real-time updates, and team collaboration features.",
    tags: ["React", "Node.js", "MongoDB", "Socket.io"],
    href: "#",
    imageGradient: "from-blue-600/40 via-cyan-600/30 to-indigo-600/40",
  },
  {
    title: "Portfolio Site",
    description:
      "This personal portfolio built with Next.js App Router — responsive, fast, and styled with Tailwind CSS.",
    tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    href: "#",
    imageGradient: "from-violet-600/40 via-purple-600/30 to-fuchsia-600/40",
  },
];

export const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Tailwind CSS",
  "Git",
  "AWS",
  "Docker",
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/yourusername" },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourusername" },
  { label: "Twitter", href: "https://twitter.com/yourusername" },
];
