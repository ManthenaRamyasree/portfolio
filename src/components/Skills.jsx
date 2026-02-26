import React from "react";
import { skills } from "../data/Skills";

const Skills = () => {
  return (
    <section id="skills" className="g-white dark:bg-gray-900 
text-black dark:text-white py-20 px-6 md:px-16 lg:px-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Skills & Technologies
        </h2>

        {/* Skills Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-6 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-slate-700 hover:shadow-lg transition hover:scale-105"
              >
                <Icon className={`text-4xl mb-3 ${skill.color}`} />
                <p className="text-sm font-medium">{skill.name}</p>
              </div>
            );
          })}
          
        </div>

      </div>
    </section>
  );
};

export default Skills;