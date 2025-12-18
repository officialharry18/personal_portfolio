const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur border-b border-purple-900">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-purple-500">
          Harry : The Coder
        </h1>

       <ul className="hidden md:flex gap-8 text-gray-300">
  <li>
    <a href="#home" className="hover:text-purple-500">
      Home
    </a>
  </li>
  <li>
    <a href="#about" className="hover:text-purple-500">
      About
    </a>
  </li>
   <li>
    <a href="#skills" className="hover:text-purple-500">
      Skills
    </a>
  </li>
  <li>
    <a href="#projects" className="hover:text-purple-500">
      Projects
    </a>
  </li>
   <li>
    <a href="#experience" className="hover:text-purple-500">
      Experience
    </a>
  </li>
  <li>
    <a href="#contact" className="hover:text-purple-500">
      Contact
    </a>
  </li>
</ul>

      </div>
    </nav>
  );
};

export default Navbar;
