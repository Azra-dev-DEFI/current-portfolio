import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Avatar from "../assets/avatar.jpg";
import { fadeIn } from "../variants";

function Banner() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-white overflow-hidden"
    >
      {/* Background gradient blobs (purple tones) */}
      <div className="absolute w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[150px] top-[-100px] left-[-150px]"></div>
      <div className="absolute w-[300px] h-[300px] bg-fuchsia-500/10 rounded-full blur-[120px] bottom-[-80px] right-[-100px]"></div>

      <div className="container mx-auto relative z-10 px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left: Text */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            {/* Name */}
            <motion.h1
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight"
            >
              Rajah{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-500 to-violet-600">
                Ibrahim
              </span>
            </motion.h1>

            {/* Roles with Type Animation */}
            <motion.h2
              variants={fadeIn("up", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
              className="text-lg sm:text-xl md:text-2xl font-medium text-gray-300"
            >
              <span className="mr-2">I am a</span>
              <TypeAnimation
                sequence={[
                  "Growth Hacker",
                  2000,
                  "Web3 & Blockchain Specialist",
                  2000,
                ]}
                speed={50}
                wrapper="span"
                repeat={Infinity}
                className="text-purple-400 font-semibold"
              />
            </motion.h2>

            {/* Bio */}
            <motion.p
              variants={fadeIn("up", 0.4)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
              className="max-w-xl mx-auto lg:mx-0 text-gray-400 leading-relaxed"
            >
              I’m a Web3 & Blockchain Specialist with expertise in growth
              hacking, brand strategy, and community building. I help innovative
              DeFi protocols, fintechs, and startups achieve rapid, authentic
              growth in the blockchain ecosystem.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={fadeIn("up", 0.5)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
              className="flex gap-6 justify-center lg:justify-start"
            >
              <Link
                to="contact"
                smooth={true}
                offset={-50}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-600 text-white font-medium shadow-md hover:shadow-fuchsia-500/30 hover:scale-105 transition duration-300 cursor-pointer"
              >
                Contact Me
              </Link>
              <a
                href="#work"
                className="px-6 py-3 rounded-xl border border-purple-400 text-purple-400 font-medium hover:bg-purple-400 hover:text-slate-900 transition duration-300"
              >
                View Portfolio
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { delay: 0.7, type: "spring", stiffness: 100 },
                },
              }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.7 }}
              className="flex gap-6 text-2xl justify-center lg:justify-start mt-6"
            >
              {[
                { icon: <FaGithub />, link: "#" },
                { icon: <FaLinkedinIn />, link: "#" },
                { icon: <FaXTwitter />, link: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  className="p-3 rounded-full bg-slate-800/70 text-gray-300 hover:bg-purple-500 hover:text-white transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: Avatar */}
          <motion.div
            variants={fadeIn("down", 0.4)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.7 }}
            className="flex justify-center"
          >
            <img
              src={Avatar}
              alt="Rajah Ibrahim"
              className="w-48 sm:w-64 md:w-80 lg:w-[22rem] rounded-full border-4 border-purple-400/40 shadow-lg shadow-purple-500/30 hover:scale-105 transition duration-500"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
