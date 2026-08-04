import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTimes,
  FaChartLine,
  FaWallet,
  FaChartPie,
  FaBullseye,
  FaFileAlt,
  FaCog,
  FaQuestionCircle,
  FaSignOutAlt,
} from "react-icons/fa";

import "./Sidebar.css";

function Sidebar({ open, onClose }) {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("user");

    localStorage.removeItem("token");

    navigate("/login");

  };

  return (

    <>

      {open &&

        <div
          className="sidebar-overlay"
          onClick={onClose}
        />

      }

      <aside
        className={`sidebar ${open ? "open" : ""}`}
      >

        <div className="sidebar-header">

          <h2>Menu</h2>

          <button onClick={onClose}>
            <FaTimes />
          </button>

        </div>

        <div className="sidebar-links">

          <NavLink to="/revenue" onClick={onClose}>
            <FaChartLine />
            <span>Revenue</span>
          </NavLink>

          <NavLink to="/expense" onClick={onClose}>
            <FaWallet />
            <span>Expense</span>
          </NavLink>

          <NavLink to="/profit" onClick={onClose}>
            <FaChartPie />
            <span>Profit</span>
          </NavLink>

          <NavLink to="/kpi" onClick={onClose}>
            <FaBullseye />
            <span>KPI</span>
          </NavLink>

          <NavLink to="/reports" onClick={onClose}>
            <FaFileAlt />
            <span>Reports</span>
          </NavLink>

        </div>

        <div className="sidebar-bottom">

          <NavLink to="/settings" onClick={onClose}>
            <FaCog />
            <span>Settings</span>
          </NavLink>

          <NavLink to="/help" onClick={onClose}>
            <FaQuestionCircle />
            <span>Help</span>
          </NavLink>

          <button
            className="logout-sidebar"
            onClick={logout}
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>

        </div>

      </aside>

    </>

  );

}

export default Sidebar;