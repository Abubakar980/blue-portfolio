import StarsBackground from "./StarsBackground";
import { Briefcase, GraduationCap } from "lucide-react";

const experiences = [
  // {
  //   type: "work",
  //   title: "Senior Full Stack Developer",
  //   company: "TechCorp Solutions",
  //   year: "2021 - Present",
  //   desc: "Led enterprise app development for 100K+ users. Improved performance by 40%.",
  // },
  // {
  //   type: "work",
  //   title: "Frontend Developer",
  //   company: "Digital Innovations Inc",
  //   year: "2019 - 2021",
  //   desc: "Built responsive React & Vue apps with pixel-perfect UI.",
  // },
  // {
  //   type: "work",
  //   title: "Junior Developer",
  //   company: "StartupHub",
  //   year: "2018 - 2019",
  //   desc: "Developed RESTful APIs, participated in agile sprints, and did code reviews.",
  // },
  // {
  //   type: "edu",
  //   title: "Bachelor of Computer Science",
  //   company: "Stanford University",
  //   year: "2014 - 2018",
  //   desc: "Graduated with honors, specialized in software engineering.",
  // },
];

const Experience = () => {
  return (
    <section className="relative py-20">
      <StarsBackground />

      {/* <h2 className="text-3xl font-bold text-center text-white mb-4">
        Experience & Education
      </h2>
      <p className="text-center text-gray-400 mb-12">My professional journey</p>

      <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-2">
        {experiences.map((item, i) => {
          const icon =
            item.type === "edu" ? (
              <GraduationCap className="w-5 h-5 inline mr-1" />
            ) : (
              <Briefcase className="w-5 h-5 inline mr-1" />
            );

          return (
            <div
              key={i}
              className="bg-blue-500/80 backdrop-blur-md text-white p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <h3 className="text-lg font-bold mb-1">
                {icon} {item.title}
              </h3>
              <span className="text-gray-200 text-sm">{item.company}</span>
              <p className="text-gray-100 text-sm mt-2">{item.desc}</p>
              <span className="text-blue-200 text-xs mt-2 block">{item.year}</span>
            </div>
          );
        })}
      </div> */}
    </section>
  );
};

export default Experience;
