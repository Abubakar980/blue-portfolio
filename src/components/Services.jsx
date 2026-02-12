import { motion } from "framer-motion";
import { Code, Server, Database, Cloud } from "lucide-react";

const services = [
  {
    icon: <Code size={36} />,
    title: "Frontend Development",
    desc: "Building modern, responsive, and interactive UIs using React and Tailwind CSS.",
  },
  {
    icon: <Server size={36} />,
    title: "Backend Development",
    desc: "Creating secure and scalable APIs using Node.js and Express.",
  },
  {
    icon: <Database size={36} />,
    title: "Database Design",
    desc: "Efficient data storage and retrieval using MongoDB and MySQL.",
  },
  {
    icon: <Database size={36} />,
    title: "FullStack Development",
    desc: "Building complete web applications from frontend to backend with seamless integration.",
  },
  // {
  //   icon: <Cloud size={36} />,
  //   title: "Deployment & DevOps",
  //   desc: "Deploying web apps on modern cloud platforms with CI/CD pipelines.",
  // },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 px-6 md:px-16 relative z-10 text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-sky-400 mb-12"
      >
        My Services
      </motion.h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            whileHover={{
              y: -10,
              boxShadow: "0 0 25px rgba(56,189,248,0.4)",
            }}
            className="bg-sky-900/30 border border-sky-800 rounded-2xl p-6 flex flex-col items-center gap-4 text-sky-100 hover:bg-sky-900/50 transition-all duration-300"
          >
            <div className="text-sky-400">{service.icon}</div>
            <h3 className="text-xl font-semibold">{service.title}</h3>
            <p className="text-sm text-sky-200/80">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
