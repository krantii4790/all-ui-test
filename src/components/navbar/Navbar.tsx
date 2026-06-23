import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="fixed top-0 z-50 w-full glass"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <h1 className="font-bold text-xl">
          Kranti<span className="text-cyan-400">.</span>
        </h1>

        <ul className="hidden md:flex gap-8">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

      </div>
    </motion.nav>
  );
}