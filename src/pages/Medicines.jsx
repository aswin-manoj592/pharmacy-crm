import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/medicines.css";

import {
  getMedicines,
  addMedicine,
  updateMedicine,
  deleteMedicine,
} from "../api/medicinesApi";

function Medicines() {
  /* ---------- STATE ---------- */
  const [medicines, setMedicines] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    stock: "",
    expiry: "",
    price: "",
  });

  /* ---------- LOAD DATA FROM MYSQL ---------- */
  useEffect(() => {
    loadMedicines();
  }, []);

  const loadMedicines = async () => {
    const res = await getMedicines();
    setMedicines(res.data);
  };

  /* ---------- STOCK STATUS ---------- */
  const getStockStatus = (stock) => {
    if (stock === 0) return "out";
    if (stock <= 5) return "low";
    return "ok";
  };

  /* ---------- FUNCTIONS ---------- */

  const openAddForm = () => {
    setFormData({ name: "", category: "", stock: "", expiry: "", price: "" });
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = (medicine) => {
    setFormData(medicine);
    setEditingId(medicine.id);
    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (editingId) {
      await updateMedicine(editingId, formData);
    } else {
      await addMedicine(formData);
    }

    setShowForm(false);
    loadMedicines(); // refresh from DB
  };

  const deleteMedicineHandler = async (id) => {
    if (window.confirm("Are you sure you want to delete this medicine?")) {
      await deleteMedicine(id);
      loadMedicines();
    }
  };

  /* ---------- UI ---------- */

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ marginLeft: "220px", width: "100%" }}>
        <div className="medicines-page">

          {/* Header */}
          <div className="medicines-header">
            <h2>Medicines</h2>
            <button className="add-btn" onClick={openAddForm}>
              + Add Medicine
            </button>
          </div>

          {/* Table */}
          <div className="table-container">
            <table className="medicine-table">
              <thead>
                <tr>
                  <th>Medicine Name</th>
                  <th>Category</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Expiry</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {medicines.map((m) => (
                  <tr key={m.id}>
                    <td>{m.name}</td>
                    <td>{m.category}</td>
                    <td>{m.stock}</td>

                    <td className={`status ${getStockStatus(m.stock)}`}>
                      {m.stock === 0
                        ? "Out of Stock"
                        : m.stock <= 5
                        ? "Low Stock"
                        : "In Stock"}
                    </td>

                    <td>{m.expiry}</td>
                    <td>₹{m.price}</td>
                    <td>
                      <button
                        className="action-btn edit"
                        onClick={() => openEditForm(m)}
                      >
                        Edit
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => deleteMedicineHandler(m.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          {/* Modal */}
          {showForm && (
            <div className="modal-overlay">
              <div className="modal">
                <h3>{editingId ? "Edit Medicine" : "Add Medicine"}</h3>

                <input
                  name="name"
                  placeholder="Medicine Name"
                  value={formData.name}
                  onChange={handleChange}
                />

                <input
                  name="category"
                  placeholder="Category"
                  value={formData.category}
                  onChange={handleChange}
                />

                <input
                  name="stock"
                  type="number"
                  placeholder="Stock"
                  value={formData.stock}
                  onChange={handleChange}
                />

                <input
                  name="expiry"
                  placeholder="Expiry (MM / YYYY)"
                  value={formData.expiry}
                  onChange={handleChange}
                />

                <input
                  name="price"
                  type="number"
                  placeholder="Price"
                  value={formData.price}
                  onChange={handleChange}
                />

                <div className="modal-actions">
                  <button onClick={handleSubmit}>
                    {editingId ? "Update" : "Add"}
                  </button>
                  <button className="cancel" onClick={() => setShowForm(false)}>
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

export default Medicines;
