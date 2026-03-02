import { motion } from "framer-motion";

const Hero = () => (
  <motion.section
    className="relative bg-black text-textLight h-screen flex items-center justify-center overflow-hidden"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1 }}
  >
    <div
      className="absolute inset-0 bg-bloodRed clip-path-hero"
      style={{
        clipPath: "polygon(0 0, 100% 0, 100% 85%, 0 100%)",
        zIndex: 0,
      }}
    ></div>

    <motion.div
      className="relative z-10 text-center max-w-2xl"
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, delay: 0.3 }}
    >
      <h1 className="text-5xl font-bold mb-4">Haseeb.techs</h1>
      <p className="text-xl mb-6">
        Freelance Portfolio | Full Stack Developer | AI Automation
      </p>
      <motion.button
        className="px-6 py-3 rounded-lg bg-neonRed text-black font-bold hover:shadow-[0_0_15px_#FF1E1E] transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Explore Projects
      </motion.button>
    </motion.div>
  </motion.section>
);

export default Hero;