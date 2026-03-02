import { useState } from "react";
import axios from "../../../api/axiosInstance";
import { useNavigate } from "react-router-dom";

const AdminAddProject = () => {
  const [form, setForm] = useState({ title: "", description: "", techStack: "" });
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("title", form.title);
      data.append("description", form.description);
      data.append("techStack", form.techStack.split(","));
      if (file) data.append("image", file);

      await axios.post("/projects", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/admin/dashboard");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form className="p-6 bg-cardBg rounded-lg shadow-lg grid gap-4 max-w-md" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Project Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        className="p-2 rounded-md bg-darkBg border border-gray-700"
        required
      />
      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="p-2 rounded-md bg-darkBg border border-gray-700"
        required
      />
      <input
        type="text"
        placeholder="Tech Stack (comma separated)"
        value={form.techStack}
        onChange={(e) => setForm({ ...form, techStack: e.target.value })}
        className="p-2 rounded-md bg-darkBg border border-gray-700"
        required
      />
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button className="bg-bloodRed p-2 rounded-lg hover:shadow-[0_0_15px_#FF1E1E]">Add Project</button>
    </form>
  );
};

export default AdminAddProject;