import { useState } from "react";
import { Link } from "react-router-dom";
import { Moon, Sun, Menu, X, User } from "lucide-react";
import AuthModal from "./AuthModal";

function Navbar() {

  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);
  const [openAuth, setOpenAuth] = useState(false);

  function toggleDark() {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  }

  function toggleMenu() {
    setMenu(!menu);
  }

  return (
    <nav className="bg-white dark:bg-gray-900 shadow sticky top-0 z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3">

        {/* 🔷 Logo */}
        <Link
          to="/"
          className="text-xl font-bold text-purple-600 hover:scale-105 transition"
        >
          EduLMS
        </Link>

        {/* 🖥️ Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 dark:text-gray-200">

          <Link to="/" className="hover:text-purple-600">
            Home
          </Link>

          <Link to="/courses" className="hover:text-purple-600">
            Courses
          </Link>

          {/* 👤 Profile */}
          <button
            onClick={() => setOpenAuth(true)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <User size={20} />
          </button>

          {/* 🌙 Dark Mode */}
          <button
            onClick={toggleDark}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

        </div>

        {/* 📱 Mobile Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-gray-700 dark:text-gray-200"
        >
          {menu ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* 📱 Mobile Menu */}
      {menu && (
        <div className="md:hidden flex flex-col gap-5 px-6 py-6 border-t text-gray-700 dark:text-gray-200">

          <Link to="/" onClick={() => setMenu(false)}>
            Home
          </Link>

          <Link to="/courses" onClick={() => setMenu(false)}>
            Courses
          </Link>

          {/* 👤 Profile */}
          <button
            onClick={() => {
              setOpenAuth(true);
              setMenu(false);
            }}
            className="w-fit p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <User size={22} />
          </button>

          {/* 🌙 Dark Mode */}
          <button
            onClick={toggleDark}
            className="w-fit p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {dark ? <Sun size={22} /> : <Moon size={22} />}
          </button>

        </div>
      )}

      {/* 🔥 Auth Modal */}
      <AuthModal
        isOpen={openAuth}
        onClose={() => setOpenAuth(false)}
      />

    </nav>
  );
}

export default Navbar;