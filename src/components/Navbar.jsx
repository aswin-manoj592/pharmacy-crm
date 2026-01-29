import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{
      height: "50px",
      background: "#1976d2",
      color: "white",
      display: "flex",
      alignItems: "center",
      padding: "0 20px"
    }}>
      <h3>💊 Pharmacy CRM</h3>
    </div>
  );
}

export default Navbar;
