import { useState } from "react";
import axios from "../../api/axiosInstance";

const ContactForm = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/contact", form);
      setSuccess("Message sent!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setSuccess("Failed to send message");
    }
  };

  return (
    <form className="grid gap-4 max-w-md" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="p-2 rounded-md bg-darkBg border border-gray-700"
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="p-2 rounded-md bg-darkBg border border-gray-700"
        required
      />
      <textarea
        placeholder="Message"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className="p-2 rounded-md bg-darkBg border border-gray-700"
        required
      />
      <button
        type="submit"
        className="bg-bloodRed p-2 rounded-lg hover:shadow-[0_0_15px_#FF1E1E]"
      >
        Send
      </button>
      {success && <p className="text-green-500">{success}</p>}
    </form>
  );
};

export default ContactForm;