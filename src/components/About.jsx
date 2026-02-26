import React from "react";
import Dark from "../assets/DarkProfile.svg";
import Light from "../assets/LiteProfile.svg";
import {useThemeContext} from "../context/ThemeContext";

const stats = [
  { number: "4.5+", label: "Years Experience" },
  { number: "80%+", label: "UI Issues Resolved" },
  { number: "10+", label: "Projects Built" },
];

const About = () => {

  const { theme } = useThemeContext();

  return (
    <section id="about" className=" bg-white dark:bg-gray-900 
text-black dark:text-white py-20 px-6 md:px-16 lg:px-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Image / Illustration */}
        <div className="flex justify-center">
          <div className="w-72 h-72 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
          <img
        src={theme === "dark" ? Dark : Light}
        alt="Developer Avatar"
        className="w-72 md:w-80 rounded-full object-cover shadow-lg"
      />
          </div>
        </div>

        {/* Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            About Me
          </h2>

          <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
            I’m a Frontend Developer with 4.5 years of experience building
            responsive and scalable web applications using React, Angular,
            and modern JavaScript technologies.
          </p>

          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            I focus on creating reusable UI components, improving user
            experience, and integrating APIs to build efficient products.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl text-center"
              >
                <h3 className="text-lg font-bold">{item.number}</h3>
                <p className="text-sm text-gray-500">{item.label}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;