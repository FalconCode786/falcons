import { motion } from "framer-motion";

const ProjectCard = ({ project }) => (
  <motion.div
    className="bg-cardBg p-6 rounded-xl shadow-lg relative overflow-hidden"
    whileHover={{ scale: 1.05, rotate: 1 }}
    transition={{ duration: 0.3 }}
  >
    <div
      className="absolute inset-0 bg-neonRed opacity-10 clip-path-card"
      style={{ clipPath: "polygon(0 0, 100% 10%, 100% 100%, 0 90%)" }}
    ></div>
    <h2 className="text-2xl font-bold mb-2">{project.title}</h2>
    <p className="mb-4">{project.description}</p>
    <div className="flex gap-2 flex-wrap">
      {project.techStack.map((tech, idx) => (
        <span
          key={idx}
          className="text-sm bg-bloodRed px-2 py-1 rounded-md"
        >
          {tech}
        </span>
      ))}
    </div>
  </motion.div>
);

export default ProjectCard;