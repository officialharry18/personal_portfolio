import { useEffect, useState } from "react";

const sectionColors = {
  home: "bg-purple-600/30",
  skills: "bg-blue-500/30",
  projects: "bg-pink-500/30",
  experience: "bg-green-500/30",
  contact: "bg-orange-500/30",
};

const CursorGlow = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [color, setColor] = useState(sectionColors.home);

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const detectSection = () => {
      const sections = document.querySelectorAll("section");
      let current = "home";

      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2) {
          current = sec.id;
        }
      });

      setColor(sectionColors[current] || sectionColors.home);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("scroll", detectSection);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("scroll", detectSection);
    };
  }, []);

  return (
    <div
      className={`pointer-events-none fixed top-0 left-0 z-0
      w-[350px] h-[350px] rounded-full blur-[140px]
      transition-colors duration-500 ${color}`}
      style={{
        transform: `translate(${pos.x - 175}px, ${pos.y - 175}px)`,
      }}
    />
  );
};

export default CursorGlow;
