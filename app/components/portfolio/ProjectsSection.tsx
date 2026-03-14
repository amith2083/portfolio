"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData, projectsButton } from "@/app/data/portfolio-data";
import { ExternalLink, Github, Youtube } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Image from "next/image";

const ProjectCard = ({ data, index }: { data: typeof projectsData[0]; index: number }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.4, delay: index * 0.08 }}
    className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 transition-colors"
  >
    {/* Color accent bar */}
    <div className="h-1 bg-gradient-warm" />
      {/*  IMAGE SECTION */}
    <div className="relative h-48 w-full overflow-hidden">
      <Image
        src={data.image}
        alt={data.name}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>

    <div className="p-6">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-bold text-foreground group-hover:text-gradient-warm transition-colors">
          {data.name}
        </h3>
        <div className="flex gap-2">
          {data.github && (
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {data.demo && (
            <a
              href={data.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-gradient-warm flex items-center justify-center text-primary-foreground"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
      {data.youtube && (
  <a
    href={data.youtube}
    target="_blank"
    rel="noopener noreferrer"
    className="w-8 h-8 rounded-lg bg-red-500 flex items-center justify-center text-white hover:bg-red-600 hover:scale-110 transition-all duration-200 shadow-md"
    title="Watch Project Explanation"
  >
    <Youtube className="w-4 h-4" />
  </a>
)}
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{data.description}</p>

      <div className="flex flex-wrap gap-2">
        {data.tech.map((t, i) => (
          <span
            key={i}
            className="text-xs font-mono px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

const ProjectsSection = () => {
  const [filter, setFilter] = useState("All");

  const filtered = projectsData.filter(
    (p) => filter === "All" || p.tech.includes(filter)
  );

  return (
    <section id="projects" className="py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading label="" title="Projects" subtitle="Things I've built with passion." />

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-12">
          {projectsButton.map((text) => (
            <button
              key={text}
              onClick={() => setFilter(text)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === text
                  ? "bg-gradient-warm text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {text}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((data, i) => (
              <ProjectCard key={data.name} data={data} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
