import { useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/reports.css";

/* -------- Chart.js -------- */
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function Reports() {
  /* ---------------- DATA ---------------- */

  const sales = [
    { date: "2026-01-12", bills: 18, mode: "UPI", amount: 5200 },
    { date: "2026-01-11", bills: 14, mode: "Cash", amount: 4100 },
    { date: "2026-01-10", bills: 21, mode: "Card", amount: 6300 },
  ];

  const inventory = [
    { name: "Paracetamol", stock: 50, expiry: "12 / 2026" },
    { name: "Amoxicillin", stock: 5, expiry: "08 / 2025" },
    { name: "Cough Syrup", stock: 0, expiry: "03 / 2025" },
  ];

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  /* ---------------- FILTER ---------------- */

  const filteredSales = sales.filter((s) => {
    if (!fromDate || !toDate) return true;
    return s.date >= fromDate && s.date <= toDate;
  });

  /* ---------------- SUMMARY ---------------- */

  const totalSales = filteredSales.reduce((sum, s) => sum + s.amount, 0);
  const lowStock = inventory.filter((i) => i.stock > 0 && i.stock <= 5).length;
  const expired = inventory.filter((i) => i.stock === 0).length;
  const profit = Math.round(totalSales * 0.2);

  /* ---------------- CHART DATA ---------------- */

  const chartData = {
    labels: filteredSales.map((s) => s.date),
    datasets: [
      {
        label: "Daily Sales (₹)",
        data: filteredSales.map((s) => s.amount),
        borderColor: "#2563eb",
        backgroundColor: "rgba(37, 99, 235, 0.2)",
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
  };

  /* ---------------- EXPORT ---------------- */

  const exportCSV = () => {
    let csv = "Date,Bills,Payment Mode,Amount\n";
    filteredSales.forEach((s) => {
      csv += `${s.date},${s.bills},${s.mode},${s.amount}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sales-report.csv";
    a.click();
  };

  /* ---------------- UI ---------------- */

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ marginLeft: "220px", width: "100%" }}>
        <div className="reports-page">

          {/* Header */}
          <div className="reports-header">
            <h2>Reports</h2>
            <div className="reports-actions">
              <input type="date" onChange={(e) => setFromDate(e.target.value)} />
              <input type="date" onChange={(e) => setToDate(e.target.value)} />
              <button className="export-btn" onClick={exportCSV}>
                Export
              </button>
            </div>
          </div>

          {/* -------- SALES GRAPH -------- */}
          <div className="report-section" style={{ height: "350px" }}>
            <h4>Sales Trend</h4>
            <Line data={chartData} options={chartOptions} />
          </div>

          {/* -------- SUMMARY CARDS -------- */}
          <div className="reports-cards">
            <div className="report-card">
              <p>Total Sales</p>
              <h3>₹{totalSales}</h3>
            </div>
            <div className="report-card warning">
              <p>Low Stock Items</p>
              <h3>{lowStock}</h3>
            </div>
            <div className="report-card danger">
              <p>Expired Medicines</p>
              <h3>{expired}</h3>
            </div>
            <div className="report-card success">
              <p>Profit (Estimate)</p>
              <h3>₹{profit}</h3>
            </div>
          </div>

          {/* -------- SALES REPORT TABLE -------- */}
          <div className="report-section">
            <h4>Sales Report</h4>
            <table className="report-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Bills</th>
                  <th>Payment Mode</th>
                  <th>Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {filteredSales.map((s, i) => (
                  <tr key={i}>
                    <td>{s.date}</td>
                    <td>{s.bills}</td>
                    <td>{s.mode}</td>
                    <td>₹{s.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* -------- INVENTORY REPORT TABLE -------- */}
          <div className="report-section">
            <h4>Inventory Report</h4>
            <table className="report-table">
              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>Stock</th>
                  <th>Expiry</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((i, idx) => (
                  <tr key={idx}>
                    <td>{i.name}</td>
                    <td>{i.stock}</td>
                    <td>{i.expiry}</td>
                    <td
                      className={`status ${
                        i.stock === 0
                          ? "danger"
                          : i.stock <= 5
                          ? "warning"
                          : "ok"
                      }`}
                    >
                      {i.stock === 0
                        ? "Out"
                        : i.stock <= 5
                        ? "Low"
                        : "OK"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Reports;
