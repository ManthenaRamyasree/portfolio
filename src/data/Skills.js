import {
  FaReact,
  FaAngular,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaBootstrap,
} from "react-icons/fa";

import { SiTypescript, SiTailwindcss, SiMongodb } from "react-icons/si";



export const skills = [
  {name:"Angular" , icon:FaAngular, color: "text-red-500"},
  { name:"React" ,icon: FaReact,color: "text-cyan-400"}, 
  {name:"JavaScript" , icon:FaJs,color: "text-yellow-400"},
  {name:"TypeScript",icon:SiTypescript,color: "text-blue-500" },
  {name:"Tailwind CSS",icon:SiTailwindcss, color: "text-sky-400"},
  {name:"HTML5",icon:FaHtml5,color: "text-orange-500"},
  {name:"CSS3", icon:FaCss3Alt,color: "text-blue-400"},
  {name:"Bootstrap",icon:FaBootstrap,color: "text-purple-500"},
  {name:"Node.js",icon:FaNodeJs,color: "text-green-500"},
  {name:"MongoDB",icon:SiMongodb,color: "text-green-400"},
  {name:"GitHub",icon:FaGitAlt,color: "text-orange-600"},
];