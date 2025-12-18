import { motion } from "framer-motion";

const experiences = [
  {
    role: "Full Stack Developer (Learner)",
    company: "Self Learning",
    period: "2024 – Present",
    description:
      "Learning and building full-stack applications using React, Tailwind CSS, Node.js and MongoDB. Focused on real-world projects and clean UI.",
  },
  {
    role: "Frontend Developer",
    company: "Personal Projects",
    period: "2023 – 2024",
    description:
      "Built responsive websites and applications using HTML, CSS, JavaScript and React with modern UI practices.",
  },
  {
    role: "Computer Science Student",
    company: "BSc IT",
    period: "2022 – 2025",
    description:
      "Studying core computer science concepts including programming, databases, and software engineering.",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 px-6 bg-[#0b0b0f] scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          My <span className="text-purple-500">Experience</span>
        </motion.h2>

        {/* Timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.2 },
            },
          }}
          className="relative border-l border-purple-900"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, x: -40 },
                visible: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mb-12 ml-6 relative"
            >
              {/* Animated Dot */}
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
                className="absolute -left-[9px] top-1 w-4 h-4
                bg-purple-500 rounded-full
                shadow-[0_0_18px_#7c3aed]"
              />

              {/* Card */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="
                  bg-[#111116]
                  border border-[#1f1f1f]
                  rounded-xl
                  p-6
                  transition-all duration-300
                  hover:border-purple-500
                  hover:shadow-[0_0_35px_#7c3aed]
                "
              >
                <h3 className="text-lg font-semibold">
                  {exp.role}
                </h3>

                <p className="text-purple-400 text-sm mb-2">
                  {exp.company} • {exp.period}
                </p>

                <p className="text-gray-400 text-sm">
                  {exp.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Experience;
