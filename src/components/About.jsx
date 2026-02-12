import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import heroImg from "../assets/image.png"; // apni image ka path yahan daalna

export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-12 relative z-10"
    >
      {/* Left Section */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="md:w-1/2 space-y-6"
      >
        <h2 className="text-4xl font-bold text-sky-400">About Me</h2>
        <p className="text-lg text-sky-100/90 leading-relaxed">
          I'm <span className="font-semibold text-sky-300">Abubakar</span>, a
          passionate Full Stack Web Developer focused on creating clean,
          interactive, and efficient web applications. I love transforming
          complex problems into elegant digital experiences.
        </p>

        <div className="mt-6 space-y-2 text-sky-200">
          <div className="flex items-center gap-2">
            <MapPin className="text-sky-400" /> Rawalpindi, Pakistan
          </div>
          <div className="flex items-center gap-2">
            <Mail className="text-sky-400" /> abubakarmujahid980@gmail.com
          </div>
          <div className="flex items-center gap-2">
            <Phone className="text-sky-400" /> +92 319 5751984
          </div>
        </div>
      </motion.div>

      {/* Right Section */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="md:w-1/2 flex flex-col items-center space-y-6"
      >
        <img
          src={heroImg}
          alt="Abubakar"
          className="w-56 h-56 rounded-full object-cover shadow-[0_0_40px_rgba(56,189,248,0.5)]"
        />
        <div className="flex flex-wrap justify-center gap-3 text-sm text-sky-100">
          <span className="px-4 py-2 bg-sky-900/40 rounded-full border border-sky-700">
            React.js
          </span>
          <span className="px-4 py-2 bg-sky-900/40 rounded-full border border-sky-700">
            Node.js
          </span>
          <span className="px-4 py-2 bg-sky-900/40 rounded-full border border-sky-700">
            Express.js
          </span>
          <span className="px-4 py-2 bg-sky-900/40 rounded-full border border-sky-700">
            MongoDB
          </span>
          <span className="px-4 py-2 bg-sky-900/40 rounded-full border border-sky-700">
            Many More...
          </span>
        </div>
      </motion.div>
    </section>
  );
}
