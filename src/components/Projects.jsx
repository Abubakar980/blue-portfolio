// import React from "react";
// import { Github, ExternalLink } from "lucide-react";

// const projects = [
//   {
//     title: "Doctor Appointment",
//     image: "/placeholder-2.jpg",
//     desc: "An online appointment booking system allowing patients to book, reschedule, and cancel appointments with integrated user authentication, role-based access for doctors and admins, and appointment tracking dashboard.",
//     tech: ["React", "Node", "MongoDB", "Express"],
//     github: "https://github.com/your-repo",
//     live: "#",
//   },
//   {
//     title: "Real Estate App",
//     image: "/placeholder-2.jpg",
//     desc: "A property listing and management platform with advanced search filters, property detail pages, authentication, and fully responsive design.",
//     tech: ["React", "Node", "MongoDB", "Express"],
//     github: "https://github.com/your-repo",
//     live: "#",
//   },
//   {
//     title: "Typescript Frontend",
//     image: "/placeholder-2.jpg",
//     desc: "Responsive design, and dynamic components built with TypeScript.",
//     tech: ["Next.js", "TypeScript", "Tailwind"],
//     github: "https://github.com/your-repo",
//     live: "#",
//   },
//   {
//     title: "Quick React Practice",
//     image: "/placeholder-2.jpg",
//     desc: "Built a conversational chatbot using the Gemini API for AI-powered responses, with all chat histories securely stored for seamless, continuous interactions. Enables users to revisit previous conversations, ensuring context-aware and personalized replies.",
//     tech: ["Next.js", "Auth.js", "Google OAuth", "Zustand", "Gemini"],
//     github: "https://github.com/your-repo",
//     live: "#",
//   },
//   {
//     title: "Netflix Clone",
//     image: "/placeholder-2.jpg",
//     desc: "MERN stack e-commerce with movies trailer and recommendation system.",
//     tech: ["React", "Node", "MongoDB", "Express"],
//     github: "https://github.com/your-repo",
//     live: "#",
//   },
//   {
//     title: "Gemini Clone",
//     image: "/placeholder-2.jpg",
//     desc: "Built a conversational chatbot using the Gemini API for AI-powered responses, with all chat histories securely stored for seamless, continuous interactions. Enables users to revisit previous conversations, ensuring context-aware and personalized replies.",
//     tech: ["React", "Node", "MongoDB", "Express", "Gemini API"],
//     github: "https://github.com/your-repo",
//     live: "#",
//   },
// ];

// export default function Projects() {
//   return (
//     <section
//       id="projects"
//       className="relative py-20 px-6 md:px-16 overflow-hidden"
//     >
//       {/* 🌌 Background layers (stars + dots) */}
//       {/* <div className="absolute inset-0 z-0">
//         <div className="absolute inset-0 bg-gradient-to-b " />
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:40px_40px] animate-[floatDots_40s_linear_infinite]" />
//       </div> */}

//       <h2 className="text-4xl font-bold text-sky-400 mb-8 text-center relative z-10">
//         Projects
//       </h2>

//       <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10">
//         {projects.map((p, i) => (
//           <div
//             key={i}
//             className="group perspective rounded-2xl"
//             style={{ height: 360 }}
//           >
//             <div className="relative w-full h-full flip-transition preserve-3d group-hover:rotate-y-180">
//               {/* Front face */}
//               <div className="card-face front absolute inset-0 backface-hidden">
//                 <div className="w-full h-full relative rounded-2xl overflow-hidden shadow-lg">
//                   <img
//                     src={p.image}
//                     alt={p.title}
//                     className="w-full h-full object-cover"
//                   />
//                   <div className="absolute left-0 right-0 bottom-0 px-4 py-4 bg-gradient-to-t from-black/80 via-black/30 to-transparent">
//                     <h3 className="text-lg font-semibold text-white drop-shadow">
//                       {p.title}
//                     </h3>
//                     <p className="text-xs text-white/80 mt-1">
//                       {p.tech.join(" • ")}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Back face */}
//               <div
//                 className="card-face back absolute inset-0 rotate-y-180 backface-hidden"
//                 style={{ transform: "rotateY(180deg)" }}
//               >
//                 <div className="w-full h-full bg-sky-900/90 text-sky-100 p-6 flex flex-col justify-between rounded-2xl">
//                   <div>
//                     <h3 className="text-2xl font-bold mb-2">{p.title}</h3>
//                     <p className="text-sm text-sky-200/90 mb-4">{p.desc}</p>
//                     <div className="flex flex-wrap gap-2 mb-4">
//                       {p.tech.map((t, idx) => (
//                         <span
//                           key={idx}
//                           className="px-3 py-1 bg-sky-800 rounded-full text-xs"
//                         >
//                           {t}
//                         </span>
//                       ))}
//                     </div>
//                   </div>

//                   <div className="flex gap-3">
//                     {/* <a
//                       href={p.live}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex-1 text-center px-4 py-2 bg-blue-500 hover:bg-blue-400 rounded-md text-white transition"
//                     >
//                       <ExternalLink size={14} className="inline mr-2" />
//                       Live Preview
//                     </a> */}
//                     <a
//                       href={p.github}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex-1 text-center px-4 py-2 bg-sky-600 hover:bg-sky-500 rounded-md text-white transition"
//                     >
//                       <Github size={14} className="inline mr-2" />
//                       GitHub
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }








import React from "react";
import { Github } from "lucide-react";
import netfliximg from "../assets/netflix.png";
import geminiclone from "../assets/geminiclone.png";
import reactPractice from "../assets/reatc.png";
import nextjsfrontend from "../assets/nextjs.png";
import realestate from "../assets/realestate.png";
import doctormern from "../assets/doctormern.png";

const projects = [
  {
    title: "Doctor Appointment",
    image: doctormern,
    desc: "An online appointment booking system allowing patients to book, reschedule, and cancel appointments with integrated user authentication, role-based access for doctors and admins, and appointment tracking dashboard.",
    tech: ["React", "Node", "MongoDB", "Express"],
    github: "https://github.com/Abubakar980/Doctor-Appointment-MERN",
    live: "#",
  },
  {
    title: "Real Estate App",
    image: realestate,
    desc: "A property listing and management platform with advanced search filters, property detail pages, authentication, and fully responsive design.",
    tech: ["React", "Node", "MongoDB", "Express"],
    github: "https://github.com/Abubakar980/Real-Estate-Using-MERN-Tailwind",
    live: "#",
  },
  {
    title: "Typescript Frontend",
    image: nextjsfrontend,
    desc: "Responsive design, and dynamic components built with TypeScript.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    github: "https://github.com/Abubakar980/Nextjs-Dashboard-Frontend",
    live: "#",
  },
  {
    title: "Quick React Practice",
    image: reactPractice,
    desc: "Built a conversational chatbot using the Gemini API for AI-powered responses with stored chat history.",
    tech: ["Next.js", "Auth.js", "Google OAuth", "Zustand", "Gemini"],
    github: "https://github.com/Abubakar980/Gemini-Clone",
    live: "#",
  },
  {
    title: "Netflix Clone",
    image: netfliximg,
    desc: "MERN stack app with movie trailers and recommendation system.",
    tech: ["React", "Node", "MongoDB", "Express"],
    github: "https://github.com/Abubakar980/Netflix-Clone",
    live: "#",
  },
  {
    title: "Gemini Clone",
    image: geminiclone,
    desc: "Conversational chatbot using Gemini API with chat history storage.",
    tech: ["React", "Node", "MongoDB", "Express", "Gemini API"],
    github: "https://github.com/Abubakar980/Gemini-Clone",
    live: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-20 px-6 md:px-16 overflow-hidden"
    >
      <h2 className="text-4xl font-bold text-sky-400 mb-12 text-center">
        Projects
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((p, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden bg-sky-900/40 backdrop-blur-md border border-sky-700
                       shadow-lg transition-all duration-300
                       hover:scale-105 hover:shadow-[0_0_25px_rgba(56,189,248,0.5)]"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <h3 className="absolute bottom-4 left-4 text-white text-lg font-semibold">
                {p.title}
              </h3>
            </div>

            {/* Content */}
            <div className="p-5 text-sky-100">
              <p className="text-sm text-sky-200 mb-4">{p.desc}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {p.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-sky-800 rounded-full text-xs"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center px-4 py-2 bg-sky-600 hover:bg-sky-500 rounded-md text-white transition"
              >
                <Github size={14} className="inline mr-2" />
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
