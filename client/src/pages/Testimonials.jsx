import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";
import TestimonialCard from "../../components/TestimonialCard";

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await axios.get("/testimonials");
        setTestimonials(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchTestimonials();
  }, []);

  return (
    <section className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {testimonials.map((t) => (
        <TestimonialCard key={t._id} testimonial={t} />
      ))}
    </section>
  );
};

export default Testimonials;