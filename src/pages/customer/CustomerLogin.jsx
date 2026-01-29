import { useState } from "react";
import axios from "axios";
import "./customerLogin.css";

function CustomerLogin() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async () => {
    setError("");

    if (phone.length !== 10) {
      setError("Enter a valid 10-digit phone number");
      return;
    }

    const res = await axios.post(
      "http://localhost:3000/auth/customer-login",
      { phone, password,
        password: password,
       }
    );

    if (res.data.success) {
      localStorage.setItem("customer", JSON.stringify(res.data.customer));
      window.location.href = "/customer/dashboard";
    } else {
      setError(res.data.message);
    }
  };

  return (
    <div className="customer-login-container">
      <div className="login-card">
        <h2>Customer Login</h2>
        <p className="subtitle">
          Login using your registered phone number
        </p>

        {error && <p className="error">{error}</p>}

        <input
          type="text"
          placeholder="Phone Number"
          maxLength="10"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password (Last 5 digits of phone)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={login}>Login</button>

        <p className="hint">
          Example: Phone <b>9876543210</b> → Password <b>43210</b>
        </p>
      </div>
    </div>
  );
}

export default CustomerLogin;
