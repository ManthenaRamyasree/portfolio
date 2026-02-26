import React from "react";
import { experience } from "../data/Experience";

const Experience = () => {
  return (
    <section
  id="experience"
  className="py-20 px-6 md:px-16 lg:px-24 scroll-mt-20
  bg-gray-50 dark:bg-gray-900
  text-gray-900 dark:text-white"
>
  <div className="max-w-5xl mx-auto">

    {/* Title */}
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
      Work Experience
    </h2>

    <div className="relative border-l border-gray-300 dark:border-gray-700">

      {experience.map((job, index) => (
        <div key={index} className="mb-12 ml-6 relative">

          {/* Timeline Dot */}
          <span className="absolute w-4 h-4 bg-blue-500 rounded-full -left-[9px] border border-white dark:border-gray-900"></span>

          {/* Card */}
          <div
            className="bg-white dark:bg-slate-800
            border border-gray-200 dark:border-slate-700
            p-6 rounded-xl shadow
            hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">
              {job.role}
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              {job.company}
            </p>

            <p className="text-sm text-blue-600 dark:text-blue-400 mb-4">
              {job.period}
            </p>

            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              {job.description.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>

        </div>
      ))}

    </div>

  </div>
</section>
  );
};

export default Experience;