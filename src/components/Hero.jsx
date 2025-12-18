import { motion } from "framer-motion";
import profilePic from "../assets/skills/profilepic.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden scroll-mt-20"
    >
      {/* 🔲 Grid Background */}
      <div className="absolute inset-0 
        bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),
            linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)]
        bg-[size:40px_40px]">
      </div>

      {/* 🌫 Noise Overlay */}
      <div className="absolute inset-0 
        bg-[url('https://grainy-gradients.vercel.app/noise.svg')]
        opacity-20">
      </div>

      {/* 💜 Purple Glow */}
      <div className="absolute -top-32 -left-32 w-[400px] h-[400px]
        bg-purple-600 rounded-full blur-[120px] opacity-20">
      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-6xl w-full px-6 
        flex flex-col md:flex-row items-center gap-12">

        {/* Left Content */}
        <motion.div
          className="md:w-1/2 text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-4xl md:text-6xl font-bold">
            Hi, I'm <span className="text-purple-500">Hariom Gupta</span>
          </h1>

          <p className="mt-4 text-xl text-gray-400">
            On The Way Of Full Stack Developer
          </p>

          <p className="mt-2 text-gray-500 max-w-md mx-auto md:mx-0">
            I build modern, fast and responsive web applications using
            React, Tailwind & modern technologies.
          </p>

          <div className="mt-8 flex justify-center md:justify-start gap-4">
            <a
              href="/Resume (1).pdf"
              download
              className="px-6 py-2 bg-purple-600 rounded-lg
              hover:bg-purple-700 transition"
            >
              Download CV
            </a>

            <a
              href="#projects"
              className="px-6 py-2 border border-purple-600
              rounded-lg hover:bg-purple-600 transition"
            >
              View Projects →
            </a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="relative group">
            <img
              src={profilePic}
              alt="Profile"
              className="w-64 h-64 md:w-72 md:h-72 rounded-full
              border-4 border-purple-500 transition-all duration-300
              group-hover:shadow-[0_0_30px_#a855f7]
              group-hover:scale-105"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
