import { motion } from "framer-motion";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "My personal portfolio built using React and Tailwind CSS with modern UI and smooth animations.",
    tech: ["React", "Tailwind"],
    live: "#",
    github: "https://github.com/officialharry18",
  },
  {
    title: "Online Doctor Consultation App",
    description:
      "(Work In Progress) Find doctors according to your needs. Built with modern UI and tools like Clerk & Vonage.",
    tech: ["React", "Tailwind", "Clerk", "Vonage", "Express"],
    live: "#",
    github: "https://github.com/officialharry18",
  },
  {
    title: "Baby Timeline",
    description:
      "Personal creative website showcasing baby milestones and gallery.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://babytimeline.vercel.app/",
    github: "https://github.com/officialharry18",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-20 px-6 bg-[#0b0b0f] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading Animation */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          My <span className="text-purple-500">Projects</span>
        </motion.h2>

        {/* Cards Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
          className="grid sm:grid-cols-2 md:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              whileHover={{ scale: 1.05 }}
              className="
                bg-[#111116]
                border border-[#1f1f1f]
                rounded-xl
                p-6
                flex flex-col
                transition-all duration-300
                hover:border-purple-500
                hover:shadow-[0_0_35px_#7c3aed]
              "
            >
              {/* Title */}
              <h3 className="text-xl font-semibold mb-3">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-4">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    viewport={{ once: true }}
                    className="text-xs px-3 py-1 rounded-full bg-[#1a1a1a] text-purple-400"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>

              {/* Buttons */}
              <div className="mt-auto flex gap-3">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 text-center px-4 py-2 text-sm rounded-lg
                  bg-purple-600 hover:bg-purple-700 transition"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 text-center px-4 py-2 text-sm rounded-lg
                  border border-purple-600 hover:bg-purple-600 transition"
                >
                  GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
