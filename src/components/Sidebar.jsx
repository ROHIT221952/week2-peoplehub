import { NavLink } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar({ isSidebarOpen, closeSidebar }) {
  return (
    <aside className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
      <h2>PeopleHub</h2>

      <nav>
        <NavLink to="/dashboard" end onClick={closeSidebar}>Dashboard</NavLink>

        <NavLink to="/employees" end onClick={closeSidebar}>Employees</NavLink>

        <NavLink to="/employees/add" end onClick={closeSidebar}>Add Employee</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
