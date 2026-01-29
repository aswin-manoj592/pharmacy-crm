import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/dashboard.css";
import { getDashboardSummary } from "../api/dashboardApi";

function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    const res = await getDashboardSummary();
    setData(res.data);
  };

  if (!data) return <p>Loading...</p>;

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ marginLeft: "220px", width: "100%" }}>
        <div className="dashboard-page">

          <h2>Admin Dashboard</h2>

          <div className="dashboard-cards">
            <div className="card">
              <p>Total Medicines</p>
              <h3>{data.totalMedicines}</h3>
            </div>

            <div className="card warning">
              <p>Low Stock</p>
              <h3>{data.lowStock}</h3>
            </div>

            <div className="card">
              <p>Total Customers</p>
              <h3>{data.totalCustomers}</h3>
            </div>

            <div className="card success">
              <p>Today's Sales</p>
              <h3>{data.todaySales}</h3>
            </div>

            <div className="card revenue">
              <p>Total Revenue</p>
              <h3>₹{data.totalRevenue}</h3>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;
