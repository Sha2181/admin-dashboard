import { FaEye } from "react-icons/fa";

const ORDER_STATUSES = [
  "Pending",
  "Placed",
  "Confirmed",
  "Accepted",
  "Pickup Scheduled",
  "Picked Up",
  "In Washing",
  "Ironing",
  "Ready For Delivery",
  "Out For Delivery",
  "Delivered",
  "Completed",
  "Cancelled",
];

function OrderTable({ orders = [], onStatusChange }) {
  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Vendor</th>
            <th>Service</th>
            <th>Amount</th>
            <th>Payment</th>
            <th>Order Status</th>
            <th>Pickup Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="9" style={{ textAlign: "center", padding: "16px" }}>
                No orders found.
              </td>
            </tr>
          ) : (
            orders.map((order) => {
              const serviceSummary =
                order.services && order.services.length > 0
                  ? order.services
                      .map(
                        (s) =>
                          `${s.serviceId?.name || "Service"} (x${s.quantity || 1})`
                      )
                      .join(", ")
                  : "-";

              return (
                <tr key={order._id}>
                  <td>#{order._id.slice(-6).toUpperCase()}</td>

                  <td>{order.customerId?.name || "Customer"}</td>

                  <td>{order.vendorId?.businessName || "Vendor"}</td>

                  <td>{serviceSummary}</td>

                  <td>₹{order.totalAmount}</td>

                  <td>
                    <span
                      className={
                        order.paymentStatus === "Paid"
                          ? "status-badge active"
                          : "status-badge inactive"
                      }
                    >
                      {order.paymentStatus}
                    </span>
                  </td>

                  <td>
                    <select
                      value={order.orderStatus}
                      onChange={(e) =>
                        onStatusChange &&
                        onStatusChange(order._id, e.target.value)
                      }
                      style={{
                        padding: "4px 8px",
                        borderRadius: "6px",
                        border: "1px solid #cbd5e1",
                        background: "#fff",
                        cursor: "pointer",
                      }}
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td>{order.pickupDate || "-"}</td>

                  <td>
                    <FaEye
                      className="action-icon"
                      title="View Order Details"
                      onClick={() =>
                        alert(
                          `Order ID: #${order._id.slice(-6).toUpperCase()}\nCustomer: ${
                            order.customerId?.name || "Customer"
                          }\nVendor: ${
                            order.vendorId?.businessName || "Vendor"
                          }\nServices: ${serviceSummary}\nAddress: ${
                            order.address
                          }\nPickup: ${order.pickupDate} (${
                            order.pickupTime
                          })\nTotal: ₹${order.totalAmount}\nCommission: ₹${
                            order.commissionAmount
                          } | Vendor Payout: ₹${order.vendorAmount}`
                        )
                      }
                    />
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default OrderTable;