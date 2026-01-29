import axios from "axios";

export const getDashboardSummary = () => {
  return axios.get("http://localhost:3000/dashboard/summary");
};
