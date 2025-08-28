import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiGithub, FiExternalLink } from "react-icons/fi";

// ✅ Import images properly
import Img1 from "../assets/EXHANGE.png";
import Img2 from "../assets/nexostaking.png";
import Img3 from "../assets/img3.png";

const projects = [
  {
    title: "Decentralized Exchange",
    description:
      "Developed a decentralized exchange app that facilitates trading and swapping between tokens.",
    image: Img1,
    github:
      "https://github.com/Azra-dev-DEFI/Decentralized-Exchange-Hardhat-Solidity-Project",
    demo: "https://dex-challenge-beta.vercel.app/",
  },
  {
    title: "Decentralized Staking App",
    description:
      "A staking dApp empowering communities with trustless group funding and smart contract automation.",
    image: Img2,
    github: "https://github.com/Azra-dev-DEFI/decentralized-staking",
    demo: "https://nexostakingapp.vercel.app",
  },
  {
    title: "Blockchain Voting dApp",
    description:
      "A decentralized voting platform demonstrating secure smart contract integration.",
    image: Img3,
    github: "https://github.com/your-username/voting-dapp",
    demo: "https://voting-dapp-demo.vercel.app",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const card = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Works() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: false });

  return (
    <section id="work" className="relative py-24 text-white">
      {/* neon background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-slate-900 to-fuchsia-900/20 blur-3xl opacity-70"></div>

      <div className="container mx-auto px-6 relative">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-pink-500 mb-16"
        >
          My Works
        </motion.h2>

        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="grid gap-12 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((proj, index) => (
            <motion.div
              key={index}
              variants={card}
              className="group relative rounded-2xl overflow-hidden shadow-lg border border-slate-700 bg-slate-900/60 backdrop-blur-lg"
            >
              {/* Image with hover overlay */}
              <div className="relative w-full h-56 overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover transform transition duration-700 group-hover:scale-110 group-hover:brightness-75"
                />
                {/* Overlay with buttons */}
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center gap-4">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/70 hover:bg-cyan-600 transition text-white shadow-md"
                  >
                    <FiGithub className="w-5 h-5" /> Code
                  </a>
                  <a
                    href={proj.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/70 hover:bg-pink-600 transition text-white shadow-md"
                  >
                    <FiExternalLink className="w-5 h-5" /> Demo
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-cyan-300 mb-3">
                  {proj.title}
                </h3>
                <p className="text-sm text-gray-300">{proj.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
