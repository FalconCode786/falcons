import { useEffect, useState } from "react";
import axios from "../../../api/axiosInstance";

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    try {
      const res = await axios.get("/contact");
      setContacts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteMessage = async (id) => {
    if (!window.confirm("Delete this message?")) return;
    try {
      await axios.delete(`/contact/${id}`);
      setContacts(contacts.filter((c) => c._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchContacts();
    })();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">Contact Messages</h2>
      <div className="flex flex-col gap-4">
        {contacts.map((c) => (
          <div key={c._id} className="bg-cardBg p-4 rounded-lg shadow-lg">
            <h3 className="font-bold">{c.name} ({c.email})</h3>
            <p className="mb-2">{c.message}</p>
            <button
              className="bg-neonRed px-2 py-1 rounded hover:shadow-[0_0_10px_#FF1E1E]"
              onClick={() => deleteMessage(c._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminContacts;