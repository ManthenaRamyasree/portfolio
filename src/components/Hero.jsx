import Dark from "../assets/Darkimage.svg";
import light from "../assets/light.svg";
import {useThemeContext} from "../context/ThemeContext"

const Hero = () => {

const { theme } = useThemeContext();


  return(
    <>
<section className="bg-white dark:bg-gray-900 
text-black dark:text-white flex items-center pt-20 pb-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div>
          <p className="text-gray-500 mb-2">Hello, I'm</p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            RamyaSree
          </h1>

          <h2 className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6">
            Frontend Engineer | React & Angular Developer
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mb-8">
            I build responsive, scalable web applications and reusable UI
            components with modern technologies.
          </p>

          {/* Buttons */}
        {/* Buttons */}
<div className="flex gap-4 mb-6">
  <a
    href="#projects"
    className="px-6 py-3 bg-black text-white dark:bg-white dark:text-black rounded-lg hover:opacity-80 transition"
  >
    View Projects
  </a>

  <a
    href="/_Resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
    hover:bg-gray-100 dark:hover:bg-gray-800 transition"
  >
    View Resume
  </a>
</div>

{/* Social Links */}
<div className="flex items-center gap-5 text-3xl">
  <a
    href="https://github.com/ManthenaRamyasree"
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition"
  >
    <i className="ri-github-fill"></i>
  </a>

  <a
    href="https://www.linkedin.com/in/ramyasree-manthena-53889319b/"
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition"
  >
    <i className="ri-linkedin-box-fill"></i>
  </a>

  <a
    href="https://medium.com/@ramyasreemanthena800"
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-600 dark:text-gray-300 hover:text-green-600 transition"
  >
    <i className="ri-medium-fill"></i>
  </a>
</div>
        </div>

        {/* Right Side Image */}
        <div className="flex justify-center">
          <img
            src={theme === "dark" ? Dark : light}
            alt="developer"
            className="w-80 md:w-96"
          />
        </div>

      </div>
    </section>
  
    </>
   
  )
}

export default Hero;
