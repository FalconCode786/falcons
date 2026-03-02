import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const ClientLayout = () => (
  <>
    <Navbar />
    <main className="min-h-screen">
      <Outlet />
    </main>
  </>
);

export default ClientLayout;