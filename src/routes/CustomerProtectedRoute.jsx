import { Navigate } from "react-router-dom";

function CustomerProtectedRoute({ children }) {
  const customer = localStorage.getItem("customer");

  // If NOT logged in → redirect to login
  if (!customer) {
    return <Navigate to="/customer/login" replace />;
  }

  // Logged in → allow access
  return children;
}

export default CustomerProtectedRoute;
