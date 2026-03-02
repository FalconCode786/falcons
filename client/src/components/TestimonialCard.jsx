import { motion } from "framer-motion";

const TestimonialCard = ({ testimonial }) => (
  <motion.div
    className="bg-cardBg p-6 rounded-xl shadow-lg relative"
    whileHover={{ scale: 1.03 }}
    transition={{ duration: 0.3 }}
  >
    <p className="italic mb-4">"{testimonial.message}"</p>
    <div className="flex items-center gap-4">
      <img
        src={testimonial.image || "/default.png"}
        alt={testimonial.name}
        className="w-12 h-12 rounded-full object-cover"
      />
      <div>
        <h3 className="font-bold">{testimonial.name}</h3>
        <p className="text-sm">{testimonial.role} @ {testimonial.company}</p>
      </div>
    </div>
  </motion.div>
);

export default TestimonialCard;