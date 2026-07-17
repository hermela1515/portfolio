import {
  FaReact,
  FaFigma,
  FaHtml5,
  FaCss3Alt,
  FaGithub,
  FaGitAlt,
  FaPython,
  FaNodeJs,
   FaPalette
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiNextdotjs,
  SiTypescript,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiVercel,
  SiPostman,
} from "react-icons/si";

const technologies = [
  { name: "React", icon: <FaReact className="text-cyan-500" /> },
  { name: "Next.js", icon: <SiNextdotjs className="dark:text-white" /> },
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-500" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
   { name: "Python", icon: <FaPython className="text-yellow-400" /> },
   { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
  { name: "GitHub", icon: <FaGithub className="dark:text-white" /> },
  { name: "Figma", icon: <FaFigma className="text-pink-500" /> },
  { name: "Vercel", icon: <SiVercel className="dark:text-white" /> },
  {
  name: "Canva",
  icon: <FaPalette className="text-cyan-500" />,
},
];

const About = () => {
  return (
    <section
      id="about"
      className="py-28 bg-white dark:bg-gray-950 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-teal-600 dark:text-teal-400 uppercase tracking-widest font-semibold">
            About Me
          </p>

          <h2 className="text-4xl font-bold mt-3 text-slate-900 dark:text-white">
            Passionate About Building Modern Web Experiences
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-full h-full rounded-3xl bg-teal-100 dark:bg-teal-900/30"></div>

              
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
              Hello, I'm Hermela 👋
            </h3>

            <p className="text-slate-600 dark:text-gray-300 leading-8 mb-5">
              I'm a Software Engineering student passionate about UI/UX design
              and modern web development. I enjoy creating responsive,
              user-friendly, and visually appealing digital products that solve
              real-world problems.
            </p>

            <p className="text-slate-600 dark:text-gray-300 leading-8 mb-8">
              My experience includes designing interfaces in Figma and building
              full-stack web applications using modern JavaScript frameworks,
              databases, version control, and deployment platforms.
            </p>

            {/* Technologies */}
            <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-5">
              Technologies & Tools
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
              {technologies.map((tech) => (
                <div
                  key={tech.name}
                  className="flex items-center gap-3 bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 hover:border-teal-500 hover:shadow-md transition"
                >
                  <span className="text-2xl">{tech.icon}</span>
                  <span className="text-slate-700 dark:text-gray-200 font-medium">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="/Hermela_Kassahun_CV.pdf"
              className="inline-block bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl transition"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;