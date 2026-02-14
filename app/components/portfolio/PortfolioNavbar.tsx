"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { navbarData } from "@/app/data/portfolio-data";
import Link from "next/link";
import Image from "next/image"
import logo from "@/app/assets/software-developer.png";

const PortfolioNavbar = () => {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="#home" className="font-mono text-lg font-bold text-gradient-warm">
      <Image
        src={logo}
        alt="Software Developer"
        className="h-10 w-auto"
        priority
      />
    </Link>
        <div className="hidden md:flex items-center gap-1">
          {navbarData.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActive(item.id)}
              className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-lg flex items-center gap-2 ${
                active === item.id
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.icon}
              {item.name}
              {active === item.id && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 bg-primary/10 rounded-lg -z-10"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="bg-gradient-warm text-primary-foreground px-5 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Hire Me
        </a>
      </div>
    </motion.nav>
  );
};

export default PortfolioNavbar;
