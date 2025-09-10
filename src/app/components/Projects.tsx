"use client";
import { motion } from "framer-motion";

const projects = [
  {
    title: "E-Commerce Store",
    description:
      "Built with Next.js + Tailwind + Medusa.js. Scalable store with secure checkout.",
    tech: ["Next.js", "Tailwind", "Medusa"],
    link: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "Modern portfolio powered by Next.js & Storyblok CMS. SEO optimized.",
    tech: ["Next.js", "Storyblok", "Vercel"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-center">Projects</h2>
      <div className="grid gap-8 sm:grid-cols-2">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            className="border rounded-lg p-6 hover:shadow-lg transition bg-background"
          >
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            <p className="text-muted-foreground mb-3">{project.description}</p>
            <p className="text-sm font-mono mb-4">
              {project.tech.join(" • ")}
            </p>
            <a
              href={project.link}
              className="text-foreground underline underline-offset-4"
              target="_blank"
            >
              View Project →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
