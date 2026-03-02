import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/admin/AdminSidebar";

const AdminLayout = () => (
  <div className="flex">
    <AdminSidebar />
    <main className="flex-1 p-6 bg-black">{<Outlet />}</main>
  </div>
);

export default AdminLayout;