import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiCheck } from "react-icons/fi";

// Skills data
const categories = [
  {
    title: "Growth Hacking",
    items: [
      "Product RoadMapping",
      "Technical & Content Writing",
      "Performance Metrics",
      "Brand Development",
      "Accessibility",
      "Marketing Strategy",
    ],
  },
  {
    title: "Blockchain",
    items: ["Solidity", "Hardhat", "Remix", "Ethers.js", "Web3.js", "Ethereum"],
  },
];

// Animations
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30, rotateX: 90 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      {/* Purple neon gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-slate-900 to-fuchsia-900/30 blur-3xl opacity-70"></div>

      <div className="container mx-auto px-6 relative">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-500 drop-shadow-lg mb-16"
        >
          My Skills
        </motion.h2>

        {/* Skill Cards */}
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="grid md:grid-cols-2 gap-12"
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={item}
              className="relative group rounded-2xl border border-purple-500/30 bg-slate-900/70 p-8 transition hover:shadow-[0_0_20px_rgba(236,72,153,0.6)] hover:scale-15"
            >
              {/* glowing border */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-fuchsia-500/60 group-hover:animate-pulse"></div>

              <h3 className="text-2xl font-bold text-purple-300 mb-6 tracking-wide uppercase">
                {cat.title}
              </h3>

              <ul className="space-y-4">
                {cat.items.map((skill) => (
                  <motion.li
                    key={skill}
                    variants={item}
                    className="flex items-center gap-3 text-gray-200 text-lg bg-slate-800/50 px-4 py-2 rounded-lg hover:bg-purple-900/40 transition-all duration-300 hover:translate-x-2"
                  >
                    <FiCheck className="text-fuchsia-400 w-5 h-5 flex-shrink-0" />
                    <span>{skill}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
