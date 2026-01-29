import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/customers.css";

import {
  getCustomers,
  addCustomer,
  updateCustomer,
  deleteCustomer,
} from "../api/customersApi";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    doctor: "",
    lastVisit: "",
  });

  /* ---------- LOAD CUSTOMERS ---------- */
  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    const res = await getCustomers();
    setCustomers(res.data);
  };

  /* ---------- FORM HANDLERS ---------- */
  const openAddForm = () => {
    setFormData({
      name: "",
      phone: "",
      age: "",
      doctor: "",
      lastVisit: "",
    });
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = (c) => {
    setFormData(c);
    setEditingId(c.id);
    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (formData.phone.length !== 10) {
      alert("Phone number must be 10 digits");
      return;
    }

    const payload = {
      ...formData,
      age: Number(formData.age),
    };

    if (editingId) {
      await updateCustomer(editingId, payload);
    } else {
      await addCustomer(payload);
    }

    setShowForm(false);
    loadCustomers();
  };

  const deleteCustomerHandler = async (id) => {
    if (window.confirm("Delete this customer?")) {
      await deleteCustomer(id);
      loadCustomers();
    }
  };

  /* ---------- UI ---------- */
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ marginLeft: "220px", width: "100%" }}>
        <div className="customers-page">

          {/* Header */}
          <div className="customers-header">
            <h2>Customers</h2>
            <button className="add-btn" onClick={openAddForm}>
              + Add Customer
            </button>
          </div>

          {/* Table */}
          <div className="table-container">
            <table className="customers-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Age</th>
                  <th>Doctor</th>
                  <th>Last Visit</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td>{c.phone}</td>
                    <td>{c.age}</td>
                    <td>{c.doctor}</td>
                    <td>{c.lastVisit}</td>
                    <td>
                      <button
                        className="action-btn edit"
                        onClick={() => openEditForm(c)}
                      >
                        Edit
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => deleteCustomerHandler(c.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          {/* MODAL */}
          {showForm && (
            <div className="modal-overlay">
              <div className="modal">
                <h3>{editingId ? "Edit Customer" : "Add Customer"}</h3>

                <input
                  name="name"
                  placeholder="Customer Name"
                  value={formData.name}
                  onChange={handleChange}
                />

                <input
                  name="phone"
                  placeholder="Phone (10 digits)"
                  value={formData.phone}
                  onChange={handleChange}
                />

                <input
                  name="age"
                  type="number"
                  placeholder="Age"
                  value={formData.age}
                  onChange={handleChange}
                />

                <input
                  name="doctor"
                  placeholder="Doctor Name"
                  value={formData.doctor}
                  onChange={handleChange}
                />

                <input
                  name="lastVisit"
                  placeholder="Last Visit (YYYY-MM-DD)"
                  value={formData.lastVisit}
                  onChange={handleChange}
                />

                <div className="modal-actions">
                  <button onClick={handleSubmit}>
                    {editingId ? "Update" : "Add"}
                  </button>
                  <button
                    className="cancel"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Customers;
