import { NavLink ,useNavigate} from "react-router-dom";
import "../styles/sidebar.css";

function Sidebar() {
     const navigate = useNavigate();
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        💊 PharmaCRM
      </div>

      <nav className="sidebar-menu">
        <NavLink to="/dashboard" className="menu-item">
          📊 Dashboard
        </NavLink>

        <NavLink to="/medicines" className="menu-item">
          💊 Medicines
        </NavLink>

        <NavLink to="/customers" className="menu-item" onClick={() => navigate("/customer")}>
          👥 Customers
        </NavLink>

        {/* <button  className="menu-item" onClick={() => navigate("/customers")}>
                <p>customers</p>
        </button> */}

        <NavLink to="/billing" className="menu-item">
          🧾 Billing
        </NavLink>

        <NavLink to="/reports" className="menu-item">
          📈 Reports
        </NavLink>

        <NavLink to="/" className="menu-item logout">
          🚪 Logout
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
