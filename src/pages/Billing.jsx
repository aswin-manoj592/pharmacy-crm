import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/billing.css";

import { getMedicines } from "../api/medicinesApi";
import { createBill } from "../api/billingApi";

function Billing() {
  /* ---------- STATE ---------- */

  const [medicines, setMedicines] = useState([]);

  const [items, setItems] = useState([
    { medicineId: "", medicineName: "", qty: 1, price: 0 },
  ]);

  const [customer, setCustomer] = useState({
    customerName: "",
    phone: "",
    paymentMode: "Cash",
  });

  /* ---------- LOAD MEDICINES FROM DB ---------- */

  useEffect(() => {
    loadMedicines();
  }, []);

  const loadMedicines = async () => {
    const res = await getMedicines();
    setMedicines(res.data);
  };

  /* ---------- BILL LOGIC ---------- */

  const subtotal = items.reduce((sum, i) => sum + i.qty * i.price, 0);
  const gst = subtotal * 0.05;
  const total = subtotal + gst;

  const addItem = () => {
    setItems([...items, { medicineId: "", medicineName: "", qty: 1, price: 0 }]);
  };

  const updateQty = (index, value) => {
    const updated = [...items];
    updated[index].qty = Number(value);
    setItems(updated);
  };

  const selectMedicine = (index, medicineId) => {
    const med = medicines.find((m) => m.id === Number(medicineId));
    const updated = [...items];

    updated[index] = {
      ...updated[index],
      medicineId: med.id,
      medicineName: med.name,
      price: med.price,
    };

    setItems(updated);
  };

  /* ---------- SUBMIT BILL ---------- */

  const submitBill = async () => {
    const payload = {
      ...customer,
      subtotal,
      gst,
      total,
      date: new Date().toISOString().split("T")[0],
      items: items.map((i) => ({
        medicineName: i.medicineName,
        qty: i.qty,
        price: i.price,
        total: i.qty * i.price,
      })),
    };

    await createBill(payload);
    alert("Bill generated successfully");

    setItems([{ medicineId: "", medicineName: "", qty: 1, price: 0 }]);
  };

  /* ---------- UI ---------- */

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ marginLeft: "220px", width: "100%" }}>
        <div className="billing-page">

          <h2>Billing</h2>

          <input
            placeholder="Customer Name"
            value={customer.customerName}
            onChange={(e) =>
              setCustomer({ ...customer, customerName: e.target.value })
            }
          />

          <input
            placeholder="Phone"
            value={customer.phone}
            onChange={(e) =>
              setCustomer({ ...customer, phone: e.target.value })
            }
          />

          <select
            value={customer.paymentMode}
            onChange={(e) =>
              setCustomer({ ...customer, paymentMode: e.target.value })
            }
          >
            <option>Cash</option>
            <option>UPI</option>
            <option>Card</option>
          </select>

          <table className="billing-table">
            <thead>
              <tr>
                <th>Medicine</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>

            <tbody>
              {items.map((i, idx) => (
                <tr key={idx}>
                  <td>
                    <select
                      value={i.medicineId}
                      onChange={(e) =>
                        selectMedicine(idx, e.target.value)
                      }
                    >
                      <option value="">Select Medicine</option>
                      {medicines.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td>
                    <input
                      type="number"
                      value={i.qty}
                      min="1"
                      onChange={(e) =>
                        updateQty(idx, e.target.value)
                      }
                    />
                  </td>

                  <td>₹{i.price}</td>
                  <td>₹{i.qty * i.price}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <button onClick={addItem}>+ Add Medicine</button>

          <h3>Subtotal: ₹{subtotal}</h3>
          <h3>GST (5%): ₹{gst}</h3>
          <h2>Total: ₹{total}</h2>

          <button className="generate-btn" onClick={submitBill}>
            Generate Bill
          </button>

        </div>
      </div>
    </div>
  );
}

export default Billing;
