import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./MainLayout.css";

function MainLayout({ children }) {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="layout">

      <Navbar toggleSidebar={toggleSidebar} />

      <Sidebar
        open={sidebarOpen}
        onClose={closeSidebar}
      />

      <main className="page-content">
        {children}
      </main>

    </div>
  );
}

export default MainLayout;