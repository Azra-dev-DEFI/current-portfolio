import React from "react";
import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";

export default function Contact() {
  return (
    <section id="contact" className="py-20 text-white">
      <div className="container mx-auto px-4 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-purple-400 mb-6"
        >
          Contact Me
        </motion.h2>

        <p className="text-gray-300 mb-10 max-w-xl mx-auto">
          I’m always open to discussing new projects, opportunities, or
          collaborations. Feel free to reach me via the links below 👇
        </p>

        {/* Quick Contact Links */}
        <div className="flex flex-wrap justify-center gap-6">
          <a
            href="mailto:rajahibrahim3@gmail.com"
            className="flex items-center gap-2 bg-slate-800/70 px-5 py-3 rounded-xl border border-slate-700 hover:border-purple-400 hover:text-purple-400 transition-all"
          >
            <FiMail /> rajahibrahim3@gmail.com
          </a>
          <a
            href="https://github.com/Azra-dev-DEFI"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-slate-800/70 px-5 py-3 rounded-xl border border-slate-700 hover:border-purple-400 hover:text-purple-400 transition-all"
          >
            <FiGithub /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/rajah-ibrahim/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-slate-800/70 px-5 py-3 rounded-xl border border-slate-700 hover:border-purple-400 hover:text-purple-400 transition-all"
          >
            <FiLinkedin /> LinkedIn
          </a>
          <a
            href="https://x.com/Coachrajah"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-slate-800/70 px-5 py-3 rounded-xl border border-slate-700 hover:border-purple-400 hover:text-purple-400 transition-all"
          >
            <FaXTwitter /> X
          </a>
        </div>
      </div>
    </section>
  );
}
