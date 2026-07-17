import { Link } from "react-router-dom";
import projects from "../data/projects";

const FeaturedProjects = () => {
  return (
    <section
      id="projects"
      className="py-28 bg-slate-50 dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-teal-600 dark:text-teal-400 uppercase font-semibold tracking-widest">
            Portfolio
          </p>

          <h2 className="text-4xl font-bold mt-3 text-slate-900 dark:text-white">
            Featured Projects
          </h2>

          <p className="mt-5 text-slate-600 dark:text-gray-300">
            Here are some of my best projects.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects
            .filter((project) => project.featured)
            .map((project) => (
              <div
                key={project.title}
                className="group bg-white dark:bg-gray-800 rounded-3xl shadow-md overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
              >
                {/* Image */}
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-slate-600 dark:text-gray-300">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mt-5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 transition-all duration-300 hover:bg-teal-600 hover:text-white hover:scale-105 cursor-default"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-wrap gap-3 mt-7">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg bg-teal-600 text-white text-sm font-medium transition-all duration-300 hover:bg-teal-700 hover:scale-105"
                      >
                        Live Demo
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-105"
                      >
                        GitHub
                      </a>
                    )}

                    {project.figma && (
                      <a
                        href={project.figma}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-105"
                      >
                        Figma
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* View All Projects */}
        <div className="text-center mt-14">
          <Link
            to="/projects"
            className="inline-block bg-slate-900 dark:bg-teal-600 text-white px-8 py-4 rounded-xl transition-all duration-300 hover:bg-slate-700 dark:hover:bg-teal-700 hover:scale-105"
          >
            View All Projects →
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedProjects;