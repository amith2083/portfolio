"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin } from "lucide-react";
import toast from 'react-hot-toast';
import SectionHeading from "./SectionHeading";

const ContactSection = () => {
;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const promise = fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  }).then((res) => res.json());

  toast.promise(promise, {
    loading: "Sending...",
    success: "Message sent successfully!",
    error: "Failed to send message. Try again later.",
  });

  const data = await promise;

  if (data.success) {
    setFormData({ name: "", email: "", message: "" });
  }
};


  return (
    <section id="contact" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-warm-soft pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <SectionHeading label="" title="Get in Touch" subtitle="Let's build something amazing together." />

        <div className="grid md:grid-cols-5 gap-8">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 flex flex-col gap-6"
          >
            <div className="bg-card border border-border rounded-2xl p-6">
              <Mail className="w-5 h-5 text-primary mb-3" />
              <h3 className="font-semibold text-foreground">Email</h3>
              <p className="text-sm text-muted-foreground mt-1">amith143.km143@gmail.com</p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <MapPin className="w-5 h-5 text-primary mb-3" />
              <h3 className="font-semibold text-foreground">Location</h3>
              <p className="text-sm text-muted-foreground mt-1">India</p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6 flex-1 flex items-center justify-center">
              <p className="text-center font-mono text-sm text-muted-foreground">
                © 2025 – 2026
                <br />
                <span className="text-gradient-warm font-bold">Amith K M</span>
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-3 bg-card border border-border rounded-2xl p-8 flex flex-col gap-5"
          >
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors"
              />
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground mb-2 block">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about your project..."
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="bg-gradient-warm text-primary-foreground px-8 py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 w-full"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
