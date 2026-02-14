"use client";

import { motion } from "framer-motion";
import { skillsData } from "@/app/data/portfolio-data";
import SectionHeading from "./SectionHeading";
import Image from "next/image";


const SkillsSection = () => {
  // Double the array for seamless marquee
  const doubled = [...skillsData, ...skillsData];

  return (
    <section id="skills" className="py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading label="" title="Skills" subtitle="Technologies I work with daily." />
      </div>

      {/* Marquee row 1 */}
      <div className="relative mt-8">
        <div className="flex animate-marquee">
          {doubled.map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1, y: -4 }}
              className="flex-shrink-0 mx-3 bg-card border border-border rounded-xl px-6 py-4 font-mono text-sm text-secondary-foreground hover:border-primary hover:text-primary transition-colors cursor-default"
            >
             <div className="flex items-center gap-3">
      <Image
        src={skill.image}
        alt={skill.name}
        width={22}
        height={22}
        className="object-contain"
      />
      <span>{skill.name}</span>
    </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee row 2 - reversed */}
      <div className="relative mt-4">
        <div className="flex animate-marquee" style={{ animationDirection: "reverse", animationDuration: "25s" }}>
          {[...doubled].reverse().map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1, y: -4 }}
              className="flex-shrink-0 mx-3 bg-gradient-warm-soft border border-primary/20 rounded-xl px-6 py-4 font-mono text-sm text-primary transition-colors cursor-default"
            >
             <div className="flex items-center gap-3">
      <Image
        src={skill.image}
        alt={skill.name}
        width={22}
        height={22}
        className="object-contain"
      />
      <span>{skill.name}</span>
    </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Static grid for clarity */}
      {/* <div className="max-w-6xl mx-auto px-6 mt-16">
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {skillsData.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ scale: 1.05 }}
              className="bg-card border border-border rounded-lg p-3 text-center text-sm font-medium text-secondary-foreground hover:border-primary/50 transition-colors"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div> */}
    </section>
  );
};

export default SkillsSection;
