import { BrowserRouter, Routes, Route } from "react-router-dom";

/* Admin pages */
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Log";
import Medicines from "./pages/Medicines";
import Customers from "./pages/Customers";
import Billing from "./pages/Billing";
import Reports from "./pages/Reports";

/* Customer pages */
import CustomerLogin from "./pages/customer/CustomerLogin";
import CustomerDashboard from "./pages/customer/CustomerDashboard";

/* Protected Route */
import CustomerProtectedRoute from "./routes/CustomerProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Admin Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/medicines" element={<Medicines />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/reports" element={<Reports />} />

        {/* Customer Routes */}
        <Route path="/customer/login" element={<CustomerLogin />} />

        <Route
          path="/customer/dashboard"
          element={
            <CustomerProtectedRoute>
              <CustomerDashboard />
            </CustomerProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
