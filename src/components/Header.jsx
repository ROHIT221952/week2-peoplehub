import "../styles/Header.css";

function Header({ toggleSidebar }) {
  return (
    <header className="header">
      <button
        className="menu-button"
        onClick={toggleSidebar}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>
      
      <h2>PeopleHub Dashboard</h2>

      <div>
        <span>Welcome, Admin</span>
      </div>
    </header>
  );
}

export default Header;
