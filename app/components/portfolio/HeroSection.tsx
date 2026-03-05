"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { heroIcons } from "@/app/data/portfolio-data";
import { ArrowDown } from "lucide-react";
import profilePic from "@/app/assets/profilePic.jpg";
import ParticleField from "./ParticleField";

const HeroSection = () => {
  return (
   <section
  id="home"
  className="min-h-screen flex items-center relative overflow-hidden pt-24"
>
   <ParticleField /> 
  <div className="max-w-6xl mx-auto px-6 w-full">
    <div className="grid md:grid-cols-2 gap-16 items-center">

      {/* LEFT SIDE */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <motion.span
          className="font-mono text-sm text-primary inline-block mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          Hello , I'm
        </motion.span>

        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95]">
          <span className="text-foreground">Amith</span>
          <br />
          <span className="text-gradient-warm">K M</span>
        </h1>

        <motion.p
          className="text-xl md:text-2xl text-muted-foreground mt-8 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          Full-Stack Developer
          <span className="text-primary"> · </span>
          MERN Enthusiast
        </motion.p>

        <motion.div
          className="flex items-center gap-4 mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          <a
            href="#contact"
            className="bg-gradient-warm text-primary-foreground px-8 py-3.5 rounded-xl font-semibold hover:opacity-90 transition"
          >
            Let's Connect
          </a>

          <a
            href="/amith-resume.pdf"
            download
            className="border border-border text-foreground px-8 py-3.5 rounded-xl font-semibold hover:bg-secondary transition"
          >
            Resume ↓
          </a>
        </motion.div>

        <motion.div
          className="flex items-center gap-4 mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          {heroIcons.map((item, i) => (
            <a
              key={i}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition"
            >
              {item.icon}
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* RIGHT SIDE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="relative flex justify-center md:justify-end"
      >
        <div className="relative">

          {/* MAIN CARD */}
          <div className="relative w-80 h-80 md:w-[420px] md:h-[420px] rounded-2xl bg-card border border-border shadow-2xl overflow-hidden">

            <Image
              src={profilePic}
              alt="Amith K M"
              fill
              className="object-cover"
              priority
            />

            {/* Glow border effect */}
            <div className="absolute inset-0 rounded-2xl ring-1 ring-primary/20" />
          </div>

          {/* TOP RIGHT CORNER ACCENT */}
          <div className="absolute -top-5 -right-5 w-24 h-24 border-t-2 border-r-2 border-primary rounded-tr-2xl" />

          {/* BOTTOM LEFT CORNER ACCENT */}
          <div className="absolute -bottom-5 -left-5 w-24 h-24 border-b-2 border-l-2 border-primary rounded-bl-2xl" />

          {/* PROJECT CARD */}
          <motion.div
            className="absolute -bottom-6 -right-6 bg-card border border-border rounded-xl px-5 py-3 shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2 }}
          >
            <span className="font-mono text-sm text-primary font-bold">
              3+
            </span>
            <p className="text-xs text-muted-foreground">
              Projects Built
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  </div>
</section>

  );
};

export default HeroSection;
