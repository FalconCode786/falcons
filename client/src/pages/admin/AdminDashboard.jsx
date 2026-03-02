import { useEffect, useState } from "react";
import axios from "../../../api/axiosInstance";

const AdminDashboard = () => {
  const [projects, setProjects] = useState([]);

  const fetchProjects = async () => {
    try {
      const res = await axios.get("/projects");
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProject = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      await axios.delete(`/projects/${id}`);
      setProjects(projects.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchProjects();
    })();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">Admin Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <div key={project._id} className="bg-cardBg p-4 rounded-lg shadow-lg">
            <h3 className="font-bold text-xl mb-2">{project.title}</h3>
            <p className="mb-2">{project.description}</p>
            <div className="flex gap-2">
              <button
                className="bg-neonRed px-2 py-1 rounded hover:shadow-[0_0_10px_#FF1E1E]"
                onClick={() => deleteProject(project._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;