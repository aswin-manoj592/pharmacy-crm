import { useEffect, useState } from "react";
import axios from "axios";

function CustomerPurchases() {
  const customer = JSON.parse(localStorage.getItem("customer"));
  const [bills, setBills] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/billing/customer/${customer.phone}`)
      .then((res) => setBills(res.data));
  }, []);

  return (
    <div className="card">
      <h3>Purchase History</h3>

      {bills.map((b) => (
        <div key={b.id}>
          <p>Date: {b.date}</p>
          <ul>
            {b.items.map((i, idx) => (
              <li key={idx}>
                {i.medicineName} – {i.qty} × ₹{i.price} ={i.price}
              </li>
            ))}
          </ul>
          <strong>Total: ₹{b.total}</strong>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default CustomerPurchases;
