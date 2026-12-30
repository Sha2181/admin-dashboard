import { useEffect, useState } from "react";
import api from "../services/api";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setLoading(true);
        const res = await api.get("/customers");
        setCustomers(
          Array.isArray(res.data) ? res.data : res.data.customers || []
        );
      } catch (err) {
        console.error("Error fetching customers:", err);
        setError("Could not load customers. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete customer "${name || "this user"}"?`
    );
    if (!confirmed) return;

    try {
      setDeletingId(id);
      await api.delete(`/customers/${id}`);
      setCustomers((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      console.error("Error deleting customer:", err);
      alert("Could not delete customer. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = customers.filter((c) => {
    const q = search.toLowerCase();
    return (
      (c.name || "").toLowerCase().includes(q) ||
      (c.email || "").toLowerCase().includes(q) ||
      (c.phone || "").toLowerCase().includes(q)
    );
  });

  return (
    <div style={{ padding: "24px" }}>
      <div style={{ marginBottom: "20px" }}>
        <h1 style={{ fontSize: "1.8rem", color: "#064e3b", margin: 0 }}>
          Customers
        </h1>
        <p style={{ color: "#4b5563", marginTop: "4px" }}>
          View and manage registered laundry customers ({filtered.length}).
        </p>
      </div>

      <input
        type="text"
        placeholder="Search by name, email, or phone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px 16px",
          borderRadius: "999px",
          border: "1px solid #d1fae5",
          marginBottom: "20px",
          outline: "none",
          background: "#fff",
        }}
      />

      {error && (
        <p style={{ color: "#dc2626", marginBottom: "12px" }}>{error}</p>
      )}

      <div
        style={{
          background: "#fff",
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
          overflowX: "auto",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left",
          }}
        >
          <thead>
            <tr
              style={{
                borderBottom: "1px solid #e5e7eb",
                color: "#064e3b",
                fontSize: "0.8rem",
                textTransform: "uppercase",
              }}
            >
              <th style={{ padding: "14px 18px" }}>Name</th>
              <th style={{ padding: "14px 18px" }}>Email</th>
              <th style={{ padding: "14px 18px" }}>Phone</th>
              <th style={{ padding: "14px 18px" }}>Role</th>
              <th style={{ padding: "14px 18px" }}>Joined</th>
              <th style={{ padding: "14px 18px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={6}
                  style={{
                    padding: "24px",
                    textAlign: "center",
                    color: "#6b7280",
                  }}
                >
                  Loading customers...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  style={{
                    padding: "24px",
                    textAlign: "center",
                    color: "#6b7280",
                  }}
                >
                  No customers found.
                </td>
              </tr>
            ) : (
              filtered.map((customer) => (
                <tr
                  key={customer._id}
                  style={{
                    borderBottom: "1px solid #f3f4f6",
                    fontSize: "0.92rem",
                  }}
                >
                  <td
                    style={{
                      padding: "14px 18px",
                      fontWeight: 500,
                      color: "#111827",
                    }}
                  >
                    {customer.name || "—"}
                  </td>
                  <td style={{ padding: "14px 18px", color: "#374151" }}>
                    {customer.email || "—"}
                  </td>
                  <td style={{ padding: "14px 18px", color: "#374151" }}>
                    {customer.phone || "—"}
                  </td>
                  <td style={{ padding: "14px 18px" }}>
                    <span
                      style={{
                        background: "#d1fae5",
                        color: "#065f46",
                        padding: "4px 10px",
                        borderRadius: "999px",
                        fontSize: "0.78rem",
                        fontWeight: 600,
                        textTransform: "capitalize",
                      }}
                    >
                      {customer.role || "customer"}
                    </span>
                  </td>
                  <td style={{ padding: "14px 18px", color: "#6b7280" }}>
                    {customer.createdAt
                      ? new Date(customer.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "—"}
                  </td>
                  <td style={{ padding: "14px 18px" }}>
                    <button
                      onClick={() => handleDelete(customer._id, customer.name)}
                      disabled={deletingId === customer._id}
                      style={{
                        background: "#fee2e2",
                        color: "#b91c1c",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "8px",
                        cursor: deletingId === customer._id ? "not-allowed" : "pointer",
                        opacity: deletingId === customer._id ? 0.6 : 1,
                        fontSize: "0.82rem",
                        fontWeight: 600,
                      }}
                    >
                      {deletingId === customer._id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}