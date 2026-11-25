import { NavLink } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>PeopleHub</h2>

      <nav>
        <NavLink to="/dashboard" end>Dashboard</NavLink>

        <NavLink to="/employees" end>Employees</NavLink>

        <NavLink to="/employees/add" end>Add Employee</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
