import { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader";
import SearchBar from "../../components/SearchBar";
import CityTable from "../../components/CityTable";
import api from "../../services/api";

function Cities() {
  const [cities, setCities] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingCity, setEditingCity] = useState(null);

  const [formData, setFormData] = useState({
    city: "",
    state: "",
    status: "Active",
  });

  const fetchCities = async () => {
    try {
      setLoading(true);
      const res = await api.get("/cities");
      setCities(res.data || []);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load cities");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCities();
  }, []);

  const openAddModal = () => {
    setEditingCity(null);
    setFormData({ city: "", state: "", status: "Active" });
    setShowModal(true);
  };

  const openEditModal = (cityObj) => {
    setEditingCity(cityObj);
    setFormData({
      city: cityObj.city,
      state: cityObj.state,
      status: cityObj.status,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCity) {
        await api.put(`/cities/${editingCity._id}`, formData);
      } else {
        await api.post("/cities", formData);
      }
      setShowModal(false);
      fetchCities();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save city");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this city?")) return;
    try {
      await api.delete(`/cities/${id}`);
      fetchCities();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete city");
    }
  };

  const filteredCities = cities.filter((c) => {
    const term = search.toLowerCase();
    return (
      c.city?.toLowerCase().includes(term) ||
      c.state?.toLowerCase().includes(term) ||
      c.status?.toLowerCase().includes(term)
    );
  });

  if (loading) return <h3>Loading...</h3>;
  if (error) return <h3>{error}</h3>;

  return (
    <div>
      <div onClick={openAddModal}>
        <PageHeader
          title="Cities"
          description="Manage all supported service cities."
          buttonText="+ Add City"
        />
      </div>

      <div onChange={(e) => setSearch(e.target.value)}>
        <SearchBar placeholder="Search city..." />
      </div>

      <CityTable
        cities={filteredCities}
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              background: "#fff",
              padding: "24px",
              borderRadius: "10px",
              width: "400px",
              maxWidth: "90%",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ marginBottom: "16px" }}>
              {editingCity ? "Edit City" : "Add New City"}
            </h3>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "4px" }}>
                  City Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hyderabad"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px" }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "4px" }}>
                  State
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Telangana"
                  value={formData.state}
                  onChange={(e) =>
                    setFormData({ ...formData, state: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px" }}
                />
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", marginBottom: "4px" }}>
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px" }}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{ padding: "8px 14px" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: "8px 14px",
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  {editingCity ? "Update City" : "Save City"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cities;