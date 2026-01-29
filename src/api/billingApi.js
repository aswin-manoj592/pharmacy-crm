import { useEffect } from "react";
import { getMedicines } from "../api/medicinesApi";
import axios from "axios";

const API_URL = "http://localhost:3000/billing";

export const createBill = (data) =>
  axios.post(API_URL, data, {
    headers: { "Content-Type": "application/json" },
  });

export const getBills = () => axios.get(API_URL);
