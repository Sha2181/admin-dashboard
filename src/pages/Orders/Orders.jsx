import { useEffect, useState } from "react";
import api from "../../services/api";
import PageHeader from "../../components/PageHeader";
import SearchBar from "../../components/SearchBar";
import OrderTable from "../../components/OrderTable";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [servicesList, setServicesList] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    customerId: "",
    vendorId: "",
    serviceId: "",
    quantity: 1,
    address: "",
    pickupDate: "",
    pickupTime: "10:00 AM",
    paymentStatus: "Pending",
  });

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get("/orders");
      setOrders(response.data || []);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const fetchDropdownData = async () => {
    try {
      const [vendorRes, serviceRes] = await Promise.all([
        api.get("/vendors"),
        api.get("/services"),
      ]);
      setVendors(vendorRes.data || []);
      setServicesList(serviceRes.data || []);
    } catch (err) {
      console.error("Failed to load vendors/services:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchDropdownData();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await api.patch(`/orders/${orderId}/status`, { orderStatus: newStatus });
      fetchOrders();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update order status");
    }
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        vendorId: formData.vendorId,
        services: [
          {
            serviceId: formData.serviceId,
            quantity: Number(formData.quantity) || 1,
          },
        ],
        address: formData.address,
        pickupDate: formData.pickupDate,
        pickupTime: formData.pickupTime,
        paymentStatus: formData.paymentStatus,
      };

      if (formData.customerId.trim()) {
        payload.customerId = formData.customerId.trim();
      }

      await api.post("/orders", payload);
      setShowModal(false);
      setFormData({
        customerId: "",
        vendorId: "",
        serviceId: "",
        quantity: 1,
        address: "",
        pickupDate: "",
        pickupTime: "10:00 AM",
        paymentStatus: "Pending",
      });
      fetchOrders();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Failed to create order (make sure you are logged in)"
      );
    }
  };

  const filteredOrders = orders.filter((order) => {
    const term = search.toLowerCase();
    const idStr = order._id?.toLowerCase() || "";
    const customerName = order.customerId?.name?.toLowerCase() || "";
    const vendorName = order.vendorId?.businessName?.toLowerCase() || "";
    const statusStr = order.orderStatus?.toLowerCase() || "";
    const paymentStr = order.paymentStatus?.toLowerCase() || "";

    return (
      idStr.includes(term) ||
      customerName.includes(term) ||
      vendorName.includes(term) ||
      statusStr.includes(term) ||
      paymentStr.includes(term)
    );
  });

  if (loading) return <h3>Loading...</h3>;
  if (error) return <h3>{error}</h3>;

  return (
    <div>
      <div onClick={() => setShowModal(true)}>
        <PageHeader
          title="Orders"
          description="Manage customer laundry orders."
          buttonText="+ New Order"
        />
      </div>

      <div onChange={(e) => setSearch(e.target.value)}>
        <SearchBar placeholder="Search order..." />
      </div>

      <OrderTable
        orders={filteredOrders}
        onStatusChange={handleStatusChange}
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
              width: "450px",
              maxWidth: "92%",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ marginBottom: "16px" }}>Create New Laundry Order</h3>
            <form onSubmit={handleCreateOrder}>
              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "4px" }}>
                  Vendor
                </label>
                <select
                  required
                  value={formData.vendorId}
                  onChange={(e) =>
                    setFormData({ ...formData, vendorId: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px" }}
                >
                  <option value="">-- Select Vendor --</option>
                  {vendors.map((v) => (
                    <option key={v._id} value={v._id}>
                      {v.businessName} ({v.city || "City"})
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "4px" }}>
                  Laundry Service
                </label>
                <select
                  required
                  value={formData.serviceId}
                  onChange={(e) =>
                    setFormData({ ...formData, serviceId: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px" }}
                >
                  <option value="">-- Select Service --</option>
                  {servicesList.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name} (₹{s.price})
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "4px" }}>
                  Quantity (Items / Kg)
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={formData.quantity}
                  onChange={(e) =>
                    setFormData({ ...formData, quantity: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px" }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "4px" }}>
                  Pickup Address
                </label>
                <input
                  type="text"
                  required
                  placeholder="House/Flat No, Street, Area"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px" }}
                />
              </div>

              <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", marginBottom: "4px" }}>
                    Pickup Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.pickupDate}
                    onChange={(e) =>
                      setFormData({ ...formData, pickupDate: e.target.value })
                    }
                    style={{ width: "100%", padding: "8px" }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", marginBottom: "4px" }}>
                    Pickup Time
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.pickupTime}
                    onChange={(e) =>
                      setFormData({ ...formData, pickupTime: e.target.value })
                    }
                    style={{ width: "100%", padding: "8px" }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "4px" }}>
                  Payment Status
                </label>
                <select
                  value={formData.paymentStatus}
                  onChange={(e) =>
                    setFormData({ ...formData, paymentStatus: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px" }}
                >
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                </select>
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", marginBottom: "4px" }}>
                  Customer ID (Optional — defaults to logged-in user)
                </label>
                <input
                  type="text"
                  placeholder="MongoDB User ObjectId (optional)"
                  value={formData.customerId}
                  onChange={(e) =>
                    setFormData({ ...formData, customerId: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px" }}
                />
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
                  Create Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;