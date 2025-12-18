import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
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
          About <span className="text-purple-500">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-gray-400 leading-relaxed"
          >
            <p className="mb-4">
              Hello! I’m{" "}
              <span className="text-white font-semibold">
                Hariom Gupta
              </span>
              , a passionate Full Stack Developer who loves building
              modern, fast and user-friendly web applications.
            </p>

            <p className="mb-4">
              I'm working towards mastering React, Tailwind CSS,
              JavaScript and backend integration. I enjoy turning
              complex problems into clean and simple solutions.
            </p>

            <p>
              Currently, I’m focused on improving my skills and
              building real-world projects.
            </p>
          </motion.div>

          {/* Right Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { title: "8+", label: "Months Learning" },
              { title: "2+", label: "Projects" },
              { title: "React", label: "Main Skill" },
              { title: "Open", label: "For New Skills" },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="bg-[#111] p-6 rounded-xl border border-purple-900
                hover:shadow-[0_0_25px_#7c3aed] transition duration-300"
              >
                <h3 className="text-purple-500 text-2xl font-bold">
                  {item.title}
                </h3>
                <p className="text-gray-400 mt-1">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
