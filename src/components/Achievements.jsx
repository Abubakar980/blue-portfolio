import React from "react";
import { motion } from "framer-motion";
import { Award, Trophy, Star } from "lucide-react";

const achievements = [
  {
    icon: <Award size={32} />,
    title: "Certified Frontend Developer",
    desc: "Completed advanced React & JavaScript certification with distinction.",
    year: "2024",
  },
  {
    icon: <Trophy size={32} />,
    title: "Hackathon Finalist",
    desc: "Reached top 10 in nationwide coding hackathon organized by GDSC.",
    year: "2023",
  },
  {
    icon: <Star size={32} />,
    title: "1K LinkedIn Followers",
    desc: "Built a strong developer network through consistent learning & sharing.",
    year: "2025",
  },
  {
    icon: <Award size={32} />,
    title: "Certified Frontend Developer",
    desc: "Completed advanced React & JavaScript certification with distinction.",
    year: "2024",
  },
  {
    icon: <Trophy size={32} />,
    title: "Hackathon Finalist",
    desc: "Reached top 10 in nationwide coding hackathon organized by GDSC.",
    year: "2023",
  },
  {
    icon: <Star size={32} />,
    title: "1K LinkedIn Followers",
    desc: "Built a strong developer network through consistent learning & sharing.",
    year: "2025",
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative py-20 px-6 md:px-16  text-white overflow-hidden"
    >
      {/* ⭐ Starry Background */}
      {/* <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-[radial-gradient(white_1px,transparent_1px)] bg-[size:40px_40px] opacity-10 animate-pulse"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0f1e]/60 to-[#0a0f1e]"></div>
      </div> */}

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-bold mb-12"
        >
          My <span className="text-blue-500">Achievements</span>
        </motion.h2>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="relative bg-[#0f1629]/70 border border-blue-900 rounded-2xl p-8 shadow-[0_0_25px_rgba(56,189,248,0.15)] 
              hover:shadow-[0_0_40px_rgba(56,189,248,0.35)] transition duration-300 backdrop-blur-md"
            >
              <div className="flex justify-center mb-4 text-blue-400">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-blue-300 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-300 text-sm mb-3">{item.desc}</p>
              <p className="text-xs text-blue-400">{item.year}</p>

              {/* Floating sparkle effect */}
              <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <span className="absolute w-2 h-2 bg-blue-400/40 rounded-full animate-ping top-3 left-5"></span>
                <span className="absolute w-1.5 h-1.5 bg-blue-300/30 rounded-full animate-bounce top-8 right-10"></span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
