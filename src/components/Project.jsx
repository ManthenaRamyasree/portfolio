import React from "react";
import { projects } from "../data/Project";

const Projects = () => {
  return (
   <section
  id="projects"
  className="bg-gray-50 dark:bg-gray-900
  text-gray-900 dark:text-white
  py-20 px-6 md:px-16 lg:px-24 scroll-mt-20"
>
  <div className="max-w-6xl mx-auto">

    <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
      Projects
    </h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project, index) => (
        <div
          key={index}
          className="bg-white dark:bg-slate-800
          border border-gray-200 dark:border-slate-700
          rounded-xl overflow-hidden
          hover:shadow-lg hover:-translate-y-1 transition"
        >
          {/* Image */}
          <div className="h-48 bg-gray-200 dark:bg-slate-700 flex items-center justify-center">
            <span className="text-gray-500 dark:text-gray-400 obect-cover">
              <img src={project.image} alt="Project images" />
             
            </span>
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">
              {project.title}
            </h3>

            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="text-xs
                  bg-gray-100 dark:bg-slate-700
                  text-gray-700 dark:text-gray-300
                  px-3 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              {/* <a
                href={project.github}
                target="_blank"
                className="text-sm px-4 py-2
                bg-gray-200 dark:bg-slate-700
                text-gray-800 dark:text-gray-200
                rounded-lg hover:bg-gray-300 dark:hover:bg-slate-600 transition"
              >
                GitHub
              </a> */}

              <a
                href={project.demo}
                target="_blank"
                className="text-sm px-4 py-2
                bg-blue-600 text-white
                rounded-lg hover:bg-blue-500 transition"
              >
                Live Demo
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>

  </div>
</section>
  );
};

export default Projects;