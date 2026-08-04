import Sidebar from "./Sidebar";
import { NavLink } from "react-router-dom";
import { useState } from "react";
// import { FaBars } from "react-icons/fa";
// import { useState } from "react";
import {
  FaBars,
  FaSearch,
  FaBell,
  FaUserCircle,
} from "react-icons/fa";


import "./Navbar.css";

function Navbar({ toggleSidebar }) {

  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  
  return (

    <header className="navbar">

      {/* LEFT */}

     <div className="navbar-left">

  <button
  className="menu-btn"
  onClick={toggleSidebar}
>
  <FaBars />
</button>

  <div className="logo">

    <div className="logo-icon">
      ✨
    </div>

    <div className="logo-text">

      <h2>InsightIQ</h2>

      <span>AI Executive Analytics</span>

    </div>

  </div>

</div>

      {/* </div> */}

      {/* CENTER */}

      <nav className="navbar-center">

        <NavLink to="/dashboard">
          Dashboard
        </NavLink>

        

        <NavLink to="/products">
          Products
        </NavLink>

        <NavLink to="/aiadvisor">
          AI Advisor
        </NavLink>

      </nav>

      {/* RIGHT */}

      <div className="navbar-right">

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search..."
          />

        </div>

        <div
    className="notification"
    onClick={() =>
        setShowNotifications(!showNotifications)
    }
>

    <FaBell />

    <span>4</span>

    {showNotifications && (

        <div className="notification-dropdown">

            <h4>Notifications</h4>

            <div className="notification-item">
                📈 Revenue increased by 12%
            </div>

            <div className="notification-item">
                🤖 AI generated monthly report
            </div>

            <div className="notification-item">
                👤 3 New users joined
            </div>

            <div className="notification-item">
                💰 Payment received successfully
            </div>

            <button className="view-all-btn">

                View All →

            </button>

        </div>

    )}

</div>

       <div
    className="profile"
    onClick={() => setShowProfile(!showProfile)}
>

    <FaUserCircle className="profile-icon"/>

    <div className="profile-info">

        <h4>{user.username || user.name || "User"}</h4>

        <p>{user.role || "Frontend"}</p>

    </div>

    {showProfile && (

        <div className="profile-dropdown">

            <NavLink to="/profile">
                👤 Profile
            </NavLink>

            <NavLink to="/settings">
                ⚙ Settings
            </NavLink>

            <NavLink to="/help">
                ❓ Help
            </NavLink>

            <button
                className="logout-menu-btn"
                onClick={() => {
                    localStorage.clear();
                    window.location.href="/login";
                }}
            >
                🚪 Logout
            </button>

        </div>

    )}

</div>

      </div>

    </header>



  );

}

export default Navbar;