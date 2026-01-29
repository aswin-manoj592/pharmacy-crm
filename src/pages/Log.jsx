import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="login-page">
      <div className="login-box">
        <h1 className="login-title">PharmaCare</h1>
        <p className="login-subtitle">Pharmacy CRM System</p>

        <div className="login-form">
          <input
            type="text"
            placeholder="Username"
            className="login-input"
          />
          <input
            type="password"
            placeholder="Password"
            className="login-input"
          />

          <button
            className="login-btn"
            onClick={() => navigate("/dashboard")}
          >
            Login
          </button>

          <p className="login-footer">
            © 2026 PharmaCare. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
