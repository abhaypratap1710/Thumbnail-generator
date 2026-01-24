import { MenuIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navlinks } from "../data/navlinks";
import type { INavLink } from "../types";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <motion.nav
        className="fixed top-0 z-50 w-full backdrop-blur-md
        flex items-center justify-between
        py-4 px-6 md:px-16 lg:px-24 xl:px-32"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 250, damping: 30 }}
      >
        {/* Logo */}
        <Link to="/">
          <img src="/logo.svg" alt="logo" className="h-8 w-auto" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navlinks.map((link: INavLink) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `transition hover:text-pink-400 ${
                  isActive ? "text-pink-500" : "text-white"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Button */}
        <Link
          to="/login"
          className="hidden md:block px-6 py-2.5 rounded-full
          bg-pink-600 hover:bg-pink-700 active:scale-95 transition
          text-sm text-white font-medium"
        >
          Get Started
        </Link>


        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden text-white"
          aria-label="Open menu"
        >
          <MenuIcon size={28} />
        </button>
      </motion.nav>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-xl
            flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {/* Nav Links */}
            <div className="flex flex-col items-center gap-6">
              {navlinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <NavLink
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `text-2xl font-semibold transition-colors duration-300
                      ${isActive ? "text-pink-500" : "text-white hover:text-pink-400"}`
                    }
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}
            </div>

            {/* Close Button */}
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              onClick={() => setIsOpen(false)}
              className="mt-4 p-3 rounded-xl bg-pink-600 hover:bg-pink-700
              text-white flex items-center justify-center
              transition active:scale-90"
              aria-label="Close menu"
            >
              <XIcon size={24} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}