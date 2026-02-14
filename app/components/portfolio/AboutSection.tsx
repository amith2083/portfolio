"use client";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { aboutData, aboutText } from "@/app/data/portfolio-data";
import { Download } from "lucide-react";
import SectionHeading from "./SectionHeading";
import aboutBg from "@/app/assets/about-bg.jpg";

const Counter = ({ target, label }: { target: number; label: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setCount(i);
      if (i >= target) clearInterval(interval);
    }, 60);
    return () => clearInterval(interval);
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center">
      <span className="text-4xl font-bold text-gradient-warm">{count}+</span>
      <p className="text-sm text-muted-foreground mt-1">{label}</p>
    </div>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-32 relative">
      {/* BG accent */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
      <Image
        src={aboutBg}
        alt=""
        fill
        className="object-cover"
      />
    </div>

      <div className="max-w-6xl mx-auto px-6 relative">
        <SectionHeading label="" title="About Me" subtitle="Turning ideas into code that matters." />

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 bg-card border border-border rounded-2xl p-8"
          >
            <p className="text-lg leading-relaxed text-secondary-foreground/80">{aboutText}</p>
            <a
              href="/amith-resume.pdf"
              download
              className="inline-flex items-center gap-2 mt-8 bg-gradient-warm text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {aboutData.map((item, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-2xl p-6 flex-1 flex items-center justify-center"
              >
                <Counter target={item.amount} label={item.title} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
