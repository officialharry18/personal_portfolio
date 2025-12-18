import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 px-6 bg-[#0b0b0f] scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          Contact <span className="text-purple-500">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-4">
              Let's Talk 👋
            </h3>

            <p className="text-gray-400 mb-6">
              Have a project idea, collaboration or job opportunity?
              Feel free to reach out — I’ll reply as soon as possible.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4">
              {[
                {
                  icon: <FaGithub size={20} />,
                  link: "https://github.com/officialharry18",
                  color: "hover:border-pink-500 hover:shadow-[0_0_20px_#7c3aed]",
                },
                {
                  icon: <FaLinkedin size={20} />,
                  link: "https://linkedin.com/in/Hariom Gupta",
                  color: "hover:border-purple-500 hover:shadow-[0_0_20px_#7c3aed]",
                },
                {
                  icon: <FaInstagram size={20} />,
                  link: "https://instagram.com/itz_harry_official_1808",
                  color: "hover:border-pink-500 hover:shadow-[0_0_20px_#ec4899]",
                },
                {
                  icon: <FaEnvelope size={20} />,
                  link: "mailto:ghari6373@gmail.com",
                  color: "hover:border-green-500 hover:shadow-[0_0_20px_#22c55e]",
                },
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-3 rounded-full bg-[#111] border border-[#1f1f1f]
                  transition ${item.color}`}
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#111116] border border-[#1f1f1f] rounded-xl p-6
            hover:border-purple-500 hover:shadow-[0_0_30px_#7c3aed] transition"
          >
            {["Name", "Email"].map((label, i) => (
              <div className="mb-4" key={i}>
                <label className="text-sm text-gray-400">
                  {label}
                </label>
                <input
                  type={label === "Email" ? "email" : "text"}
                  placeholder={`Your ${label.toLowerCase()}`}
                  className="w-full mt-1 px-4 py-2 bg-[#0b0b0f] border border-[#1f1f1f]
                  rounded-lg focus:outline-none focus:border-purple-500"
                />
              </div>
            ))}

            <div className="mb-6">
              <label className="text-sm text-gray-400">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Your message"
                className="w-full mt-1 px-4 py-2 bg-[#0b0b0f] border border-[#1f1f1f]
                rounded-lg focus:outline-none focus:border-purple-500 resize-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full py-2 rounded-lg bg-purple-600
              hover:bg-purple-700 transition font-semibold"
            >
              Send Message
            </motion.button>
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
