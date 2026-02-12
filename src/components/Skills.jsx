import { motion } from "framer-motion";

const skills = [
  { name: "HTML / CSS", level: 95 },
  { name: "JavaScript (ES6+)", level: 90 },
  { name: "React.js", level: 88 },
  { name: "Node.js / Express", level: 85 },
  { name: "MongoDB", level: 80 },
  { name: "Git / GitHub", level: 85 },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 px-6 md:px-16 relative z-10 text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-sky-400 mb-12"
      >
        My Skills
      </motion.h2>

      <div className="max-w-4xl mx-auto space-y-6">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="text-left"
          >
            <div className="flex justify-between mb-2 text-sky-200">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="w-full bg-sky-950/50 h-3 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1 }}
                className="h-3 bg-gradient-to-r from-sky-500 to-blue-400 rounded-full shadow-[0_0_10px_rgba(56,189,248,0.6)]"
              ></motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
