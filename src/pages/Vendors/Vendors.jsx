import { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader";
import SearchBar from "../../components/SearchBar";
import VendorTable from "../../components/VendorTable";
import api from "../../services/api";

function Vendors() {
  const [vendors, setVendors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingVendor, setEditingVendor] = useState(null);

  const [formData, setFormData] = useState({
    businessName: "",
    ownerName: "",
    ownerEmail: "",
    ownerPhone: "",
    city: "",
    commissionPercent: 20,
    isVerified: true,
  });

  const fetchVendors = async () => {
    try {
      setLoading(true);
      const response = await api.get("/vendors");
      setVendors(response.data || []);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load vendors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const openAddModal = () => {
    setEditingVendor(null);
    setFormData({
      businessName: "",
      ownerName: "",
      ownerEmail: "",
      ownerPhone: "",
      city: "",
      commissionPercent: 20,
      isVerified: true,
    });
    setShowModal(true);
  };

  const openEditModal = (vendor) => {
    setEditingVendor(vendor);
    setFormData({
      businessName: vendor.businessName || "",
      ownerName: vendor.userId?.name || "",
      ownerEmail: vendor.userId?.email || "",
      ownerPhone: vendor.userId?.phone || "",
      city: vendor.city || "",
      commissionPercent: Math.round((vendor.commissionRate ?? 0.2) * 100),
      isVerified: Boolean(vendor.isVerified),
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        businessName: formData.businessName,
        city: formData.city,
        commissionRate: Number(formData.commissionPercent) / 100,
        isVerified: formData.isVerified,
      };

      if (editingVendor) {
        await api.put(`/vendors/${editingVendor._id}`, payload);
      } else {
        payload.ownerName = formData.ownerName;
        payload.ownerEmail = formData.ownerEmail;
        payload.ownerPhone = formData.ownerPhone;
        await api.post("/vendors", payload);
      }

      setShowModal(false);
      fetchVendors();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save vendor");
    }
  };

  const handleToggleVerify = async (vendor) => {
    try {
      await api.put(`/vendors/${vendor._id}`, {
        isVerified: !vendor.isVerified,
      });
      fetchVendors();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update vendor status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this vendor?")) return;
    try {
      await api.delete(`/vendors/${id}`);
      fetchVendors();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete vendor");
    }
  };

  const filteredVendors = vendors.filter((v) => {
    const term = search.toLowerCase();
    return (
      v.businessName?.toLowerCase().includes(term) ||
      v.city?.toLowerCase().includes(term) ||
      v.userId?.name?.toLowerCase().includes(term) ||
      v.userId?.email?.toLowerCase().includes(term) ||
      v.userId?.phone?.toLowerCase().includes(term)
    );
  });

  if (loading) return <h3>Loading...</h3>;
  if (error) return <h3>{error}</h3>;

  return (
    <div>
      <div onClick={openAddModal}>
        <PageHeader
          title="Vendors"
          description="Manage all laundry vendors."
          buttonText="+ Add Vendor"
        />
      </div>

      <div onChange={(e) => setSearch(e.target.value)}>
        <SearchBar placeholder="Search vendor..." />
      </div>

      <VendorTable
        vendors={filteredVendors}
        onEdit={openEditModal}
        onDelete={handleDelete}
        onToggleVerify={handleToggleVerify}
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
              width: "440px",
              maxWidth: "92%",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ marginBottom: "16px" }}>
              {editingVendor ? "Edit Vendor" : "Register New Vendor"}
            </h3>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "4px" }}>
                  Business / Shop Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sparkle Wash Hub"
                  value={formData.businessName}
                  onChange={(e) =>
                    setFormData({ ...formData, businessName: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px" }}
                />
              </div>

              {!editingVendor && (
                <>
                  <div style={{ marginBottom: "12px" }}>
                    <label style={{ display: "block", marginBottom: "4px" }}>
                      Owner Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Owner full name"
                      value={formData.ownerName}
                      onChange={(e) =>
                        setFormData({ ...formData, ownerName: e.target.value })
                      }
                      style={{ width: "100%", padding: "8px" }}
                    />
                  </div>

                  <div style={{ marginBottom: "12px" }}>
                    <label style={{ display: "block", marginBottom: "4px" }}>
                      Owner Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="owner@example.com"
                      value={formData.ownerEmail}
                      onChange={(e) =>
                        setFormData({ ...formData, ownerEmail: e.target.value })
                      }
                      style={{ width: "100%", padding: "8px" }}
                    />
                  </div>

                  <div style={{ marginBottom: "12px" }}>
                    <label style={{ display: "block", marginBottom: "4px" }}>
                      Owner Phone
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 9876543210"
                      value={formData.ownerPhone}
                      onChange={(e) =>
                        setFormData({ ...formData, ownerPhone: e.target.value })
                      }
                      style={{ width: "100%", padding: "8px" }}
                    />
                  </div>
                </>
              )}

              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "4px" }}>
                  City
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
                  Commission Rate (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  required
                  value={formData.commissionPercent}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      commissionPercent: e.target.value,
                    })
                  }
                  style={{ width: "100%", padding: "8px" }}
                />
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <input
                    type="checkbox"
                    checked={formData.isVerified}
                    onChange={(e) =>
                      setFormData({ ...formData, isVerified: e.target.checked })
                    }
                  />
                  Verified Vendor
                </label>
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
                  {editingVendor ? "Update Vendor" : "Save Vendor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Vendors;