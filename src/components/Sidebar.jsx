import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaConciergeBell,
  FaClipboardList,
  FaTags,
  FaCity,
  FaMoneyBillWave,
  FaChartBar,
} from "react-icons/fa";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: <FaTachometerAlt /> },
    { name: "Vendors", path: "/vendors", icon: <FaUsers /> },
    { name: "Services", path: "/services", icon: <FaConciergeBell /> },
    { name: "Orders", path: "/orders", icon: <FaClipboardList /> },
    { name: "Categories", path: "/categories", icon: <FaTags /> },
    { name: "Cities", path: "/cities", icon: <FaCity /> },
    { name: "Payments", path: "/payments", icon: <FaMoneyBillWave /> },
    { name: "Reports", path: "/reports", icon: <FaChartBar /> },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <h2>Laundry</h2>
        <p>Admin Dashboard</p>
      </div>

      <nav>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;