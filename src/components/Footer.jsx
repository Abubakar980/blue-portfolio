import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer
      className={`py-6 border-t mt-16 ${
        theme === "dark-blue"
          ? "bg-[#020B20] border-sky-800 text-sky-300"
          : "bg-white border-sky-200 text-sky-800"
      }`}
    >
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left"
        >
          © {new Date().getFullYear()} <span className="font-semibold">Abubakar</span>. All rights reserved.
        </motion.p>

        <motion.div
          className="flex gap-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sky-400 transition"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sky-400 transition"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:youremail@gmail.com"
            className="hover:text-sky-400 transition"
          >
            <Mail size={20} />
          </a>
        </motion.div>
      </div>
    </footer>
  );
}
