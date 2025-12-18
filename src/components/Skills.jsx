import { motion } from "framer-motion";

import html from "../assets/skills/html.png";
import cpp from "../assets/skills/cpp.png";
import css from "../assets/skills/css.png";
import csharp from "../assets/skills/csharp.png";
import express from "../assets/skills/express.png";
import tailwindcss from "../assets/skills/tailwindcss.png";
import reactjs from "../assets/skills/reactjs.png";
import javascript from "../assets/skills/javascript.png";
import nodejs from "../assets/skills/nodejs.png";
import mongodb from "../assets/skills/mongodb.png";
import firebase from "../assets/skills/firebase.png";
import git from "../assets/skills/git.png";
import github from "../assets/skills/github.png";
import java from "../assets/skills/java.png";
import netlify from "../assets/skills/netlify.png";
import nextjs from "../assets/skills/nextjs.png";
import postgre from "../assets/skills/postgre.png";
import postman from "../assets/skills/postman.png";
import python from "../assets/skills/python.png";
import vercel from "../assets/skills/vercel.png";
import vscode from "../assets/skills/vscode.png";

const skills = [
  { name: "HTML", level: 90, icon: html },
  { name: "CSS", level: 85, icon: css },
  { name: "Tailwind", level: 60, icon: tailwindcss },
  { name: "JavaScript", level: 60, icon: javascript },
  { name: "React", level: 75, icon: reactjs },
  { name: "Node.js", level: 65, icon: nodejs },
  { name: "MongoDB", level: 55, icon: mongodb },
  { name: "C#", level: 60, icon: csharp },
  { name: "Express", level: 60, icon: express },
  { name: "Firebase", level: 30, icon: firebase },
  { name: "Git", level: 20, icon: git },
  { name: "C++", level: 70, icon: cpp },
  { name: "GitHub", level: 50, icon: github },
  { name: "Java", level: 40, icon: java },
  { name: "Python", level: 60, icon: python },
  { name: "Netlify", level: 20, icon: netlify },
  { name: "Next.js", level: 35, icon: nextjs },
  { name: "PostgreSQL", level: 30, icon: postgre },
  { name: "Postman", level: 50, icon: postman },
  { name: "Vercel", level: 20, icon: vercel },
  { name: "VS Code", level: 60, icon: vscode },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 px-6 bg-[#0b0b0f] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          My <span className="text-purple-500">Skills</span>
        </motion.h2>

        {/* Skills Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              className="
                bg-[#111116]
                border border-[#1f1f1f]
                rounded-xl
                p-6
                flex flex-col items-center text-center
                transition-all duration-300
                hover:border-purple-500
                hover:shadow-[0_0_30px_#7c3aed]
              "
            >
              {/* Icon */}
              <img
                src={skill.icon}
                alt={skill.name}
                className="w-14 h-14 object-contain mb-4"
              />

              {/* Name */}
              <h3 className="text-lg font-semibold mb-3">
                {skill.name}
              </h3>

              {/* Progress */}
              <div className="w-full">
                <div className="flex justify-between text-sm text-gray-400 mb-1">
                  <span>Level</span>
                  <span>{skill.level}%</span>
                </div>

                <div className="w-full h-2 bg-[#1a1a1a] rounded">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="h-2 bg-purple-600 rounded"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
