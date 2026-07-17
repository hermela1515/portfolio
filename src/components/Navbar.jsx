import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <nav className="w-full h-20 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-6">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white font-bold">
            HK
          </div>

          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            Hermela Kassahun
          </h1>
        </Link>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 text-gray-700 dark:text-gray-300 font-medium">
          <li>
            <a href="#home" className="hover:text-teal-600 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-teal-600 transition">
              About
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-teal-600 transition">
              Projects
            </a>
          </li>

          <li>
            <Link to="/projects" className="hover:text-teal-600 transition">
              All Projects
            </Link>
          </li>

          <li>
            <a href="#contact" className="hover:text-teal-600 transition">
              Contact
            </a>
          </li>
          <li>
            <Link to="/Certificates" className="hover:text-teal-600 transition">
              Certificates
            </Link>
          </li>
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-4">

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-yellow-400 flex items-center justify-center transition"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Download CV */}
          <a
            href="/Hermela_Kassahun_CV.pdf"
            download
            className="hidden md:block bg-teal-600 text-white px-5 py-2 rounded-lg hover:bg-teal-700 transition"
          >
            Download CV
          </a>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;