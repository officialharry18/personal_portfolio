import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#08080c] border-t border-[#1f1f1f]">
      <div className="max-w-6xl mx-auto px-6 py-10 text-center">

        {/* NAME */}
        <h3 className="text-xl font-semibold mb-4">
          Hariom <span className="text-purple-500">Gupta</span ><span className="text-pink-500"> (Harry)</span>
        </h3>

        {/* SOCIAL ICONS */}
        <div className="flex justify-center gap-5 mb-6">
          <a
            href="https://github.com/officialharry18"
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full bg-[#111] border border-[#1f1f1f]
            hover:border-purple-500 hover:shadow-[0_0_20px_#7c3aed] transition"
          >
            <FaGithub size={18} />
          </a>

          <a
            href="https://instagram.com/itz_harry_official_1808"
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full bg-[#111] border border-[#1f1f1f]
            hover:border-pink-500 hover:shadow-[0_0_20px_#ec4899] transition"
          >
            <FaInstagram size={18} />
          </a>

          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full bg-[#111] border border-[#1f1f1f]
            hover:border-purple-500 hover:shadow-[0_0_20px_#7c3aed] transition"
          >
            <FaLinkedin size={18} />
          </a>
        </div>

        {/* COPYRIGHT */}
        <p className="text-sm text-gray-500">
            
          © {new Date().getFullYear()} Hariom Gupta. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
