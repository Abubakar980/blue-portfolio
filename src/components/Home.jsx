import { motion } from "framer-motion";
// import { useTheme } from "../context/ThemeContext";
import Typewriter from "typewriter-effect";
import heroImg from "../assets/image.png"; // apni image ka path yahan daalna

export default function Home() {
  // const { theme } = useTheme();

  return (
    <section
      id="home"
      className={`flex flex-col md:flex-row items-center justify-between min-h-screen px-8 md:px-20 
        `
      //   ${
      //   theme === "dark-blue"
      //     ? "bg-gradient-to-b from-[#020B20] to-[#071B3C] text-sky-100"
      //     : "bg-sky-50 text-sky-900"
      // }
    }
    >
      {/* LEFT SIDE */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 space-y-6"
      >
        <h1 className="text-4xl md:text-6xl font-bold">
          Hi, I’m <span className="text-sky-400">Abubakar</span>
        </h1>

        <div className="text-2xl font-medium text-sky-300">
          I am a{" "}
          <span className="text-sky-400">
            <Typewriter
              options={{
                strings: [
                  "Fullstack Developer 💻",
                  "Frontend Engineer ⚡",
                  "MERN Stack Developer 🚀",
                  "React Specialist 🎨",
                ],
                autoStart: true,
                loop: true,
              }}
            />
          </span>
        </div>

        <p className="max-w-lg leading-relaxed text-sky-200">
          I create interactive, responsive, and modern web applications that
          combine clean design with powerful functionality.
        </p>

        <div className="flex gap-4 mt-6">
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ scale: 1.1 }}
            className="px-6 py-3 bg-sky-500 hover:bg-sky-400 text-white rounded-full shadow-lg"
          >
            Hire Me
          </motion.a>
          <motion.a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            className="px-6 py-3 border border-sky-400 text-sky-300 hover:bg-sky-400 hover:text-white rounded-full"
          >
            Download CV
          </motion.a>
        </div>
      </motion.div>

      {/* RIGHT SIDE IMAGE */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex-1 mt-10 md:mt-0 flex justify-center relative"
      >
        <img
          src={heroImg}
          alt="Profile"
          className="w-[45vh] h-[45vh] object-cover rounded-xl shadow-[0_0_50px_rgba(56,189,248,0.4)]"
        />

        {/* Floating info cards */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="absolute -bottom-10 -left-10 bg-sky-900/80 backdrop-blur-lg px-4 py-2 rounded-xl shadow-lg"
        >
          🎓 <span className="text-sky-300">B.S. Computer Science</span>
        </motion.div>

        <motion.div
          initial={{ y: -40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute top-0 -right-10 bg-sky-900/80 backdrop-blur-lg px-4 py-2 rounded-xl shadow-lg"
        >
          🚀 <span className="text-sky-300">10+ Projects</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
