import { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader";
import SearchBar from "../../components/SearchBar";
import PaymentTable from "../../components/PaymentTable";
import api from "../../services/api";

function Payments() {
  const [payments, setPayments] = useState([]);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    orderId: "",
    amount: "",
    paymentMethod: "Razorpay",
    status: "Paid",
  });

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const res = await api.get("/payments");
      setPayments(res.data || []);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load payments");
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data || []);
    } catch (err) {
      console.error("Failed to load orders:", err);
    }
  };

  useEffect(() => {
    fetchPayments();
    fetchOrders();
  }, []);

  const handleOrderSelect = (e) => {
    const selectedOrderId = e.target.value;
    const selectedOrder = orders.find((o) => o._id === selectedOrderId);
    setFormData({
      ...formData,
      orderId: selectedOrderId,
      amount: selectedOrder ? selectedOrder.totalAmount : "",
    });
  };

  const handleCreatePayment = async (e) => {
    e.preventDefault();
    try {
      const created = await api.post("/payments", {
        orderId: formData.orderId,
        amount: Number(formData.amount),
        paymentMethod: formData.paymentMethod,
      });

      if (formData.status !== "Pending" && created.data?._id) {
        await api.patch(`/payments/${created.data._id}/status`, {
          status: formData.status,
        });
      }

      setShowModal(false);
      setFormData({
        orderId: "",
        amount: "",
        paymentMethod: "Razorpay",
        status: "Paid",
      });
      fetchPayments();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to record payment");
    }
  };

  const handleStatusChange = async (paymentId, nextStatus) => {
    try {
      await api.patch(`/payments/${paymentId}/status`, { status: nextStatus });
      fetchPayments();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update payment status");
    }
  };

  const filteredPayments = payments.filter((p) => {
    const term = search.toLowerCase();
    const customerName = p.orderId?.customerId?.name?.toLowerCase() || "";
    const orderCode = p.orderId?._id?.toLowerCase() || "";
    const paymentCode = p._id?.toLowerCase() || "";
    const method = p.paymentMethod?.toLowerCase() || "";
    const status = p.status?.toLowerCase() || "";

    return (
      customerName.includes(term) ||
      orderCode.includes(term) ||
      paymentCode.includes(term) ||
      method.includes(term) ||
      status.includes(term)
    );
  });

  if (loading) return <h3>Loading...</h3>;
  if (error) return <h3>{error}</h3>;

  return (
    <div>
      <div onClick={() => setShowModal(true)}>
        <PageHeader
          title="Payments"
          description="Manage customer payment transactions."
          buttonText="+ New Payment"
        />
      </div>

      <div onChange={(e) => setSearch(e.target.value)}>
        <SearchBar placeholder="Search payment..." />
      </div>

      <PaymentTable
        payments={filteredPayments}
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
              width: "420px",
              maxWidth: "90%",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ marginBottom: "16px" }}>Record New Payment</h3>
            <form onSubmit={handleCreatePayment}>
              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "4px" }}>
                  Select Order
                </label>
                <select
                  required
                  value={formData.orderId}
                  onChange={handleOrderSelect}
                  style={{ width: "100%", padding: "8px" }}
                >
                  <option value="">-- Choose an Order --</option>
                  {orders.map((o) => (
                    <option key={o._id} value={o._id}>
                      #{o._id.slice(-4).toUpperCase()} -{" "}
                      {o.customerId?.name || "Customer"} (₹{o.totalAmount})
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "4px" }}>
                  Amount (₹)
                </label>
                <input
                  type="number"
                  required
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px" }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "4px" }}>
                  Payment Method
                </label>
                <select
                  value={formData.paymentMethod}
                  onChange={(e) =>
                    setFormData({ ...formData, paymentMethod: e.target.value })
                  }
                  style={{ width: "100%", padding: "8px" }}
                >
                  <option value="Razorpay">Razorpay</option>
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                  <option value="COD">Cash / COD</option>
                </select>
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
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                  <option value="Failed">Failed</option>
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
                  Save Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Payments;