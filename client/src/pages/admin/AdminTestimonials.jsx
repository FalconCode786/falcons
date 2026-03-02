import { useEffect, useState } from "react";
import axios from "../../../api/axiosInstance";

const AdminTestimonials = () => {
  const [testimonials, setTestimonials] = useState([]);

  const fetchTestimonials = async () => {
    try {
      const res = await axios.get("/testimonials");
      setTestimonials(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTestimonial = async (id) => {
    if (!window.confirm("Delete this testimonial?")) return;
    try {
      await axios.delete(`/testimonials/${id}`);
      setTestimonials(testimonials.filter((t) => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchTestimonials();
    })();
  }, [fetchTestimonials]);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">Testimonials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {testimonials.map((t) => (
          <div
            key={t._id}
            className="bg-cardBg p-4 rounded-lg shadow-lg"
          >
            <p className="italic mb-2">"{t.message}"</p>
            <h3 className="font-bold">{t.name}</h3>
            <p className="text-sm">{t.role} @ {t.company}</p>
            <button
              className="bg-neonRed px-2 py-1 rounded mt-2 hover:shadow-[0_0_10px_#FF1E1E]"
              onClick={() => deleteTestimonial(t._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminTestimonials;