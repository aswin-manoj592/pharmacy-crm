import CustomerProfile from "./CustomerProfile";
import CustomerPurchases from "./CustomerPurchases";
import "./customerDashboard.css";

function CustomerDashboard() {
  const customer = JSON.parse(localStorage.getItem("customer"));

  const logout = () => {
    localStorage.removeItem("customer");
    window.location.href = "/customer/login";
  };

  return (
    <div className="customer-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h2>Welcome, {customer?.name}</h2>
          <p className="subtitle">
            View your profile, doctor visits, and purchase history
          </p>
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      {/* Content */}
      <div className="dashboard-content">
        <CustomerProfile />
        <CustomerPurchases />
      </div>
    </div>
  );
}

export default CustomerDashboard;
