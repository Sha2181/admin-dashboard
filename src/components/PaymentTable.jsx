import { FaEye, FaEdit } from "react-icons/fa";

function PaymentTable({ payments = [], onStatusChange }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            <th>Payment ID</th>
            <th>Customer</th>
            <th>Order ID</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {payments.length === 0 ? (
            <tr>
              <td colSpan="8" style={{ textAlign: "center", padding: "16px" }}>
                No payments found.
              </td>
            </tr>
          ) : (
            payments.map((payment) => {
              const displayPaymentId = `#${payment._id
                .slice(-5)
                .toUpperCase()}`;
              const displayOrderId = payment.orderId?._id
                ? `#${payment.orderId._id.slice(-4).toUpperCase()}`
                : "N/A";
              const customerName =
                payment.orderId?.customerId?.name || "Customer";
              const isPaid =
                payment.status === "Paid" || payment.status === "Success";

              return (
                <tr key={payment._id}>
                  <td>{displayPaymentId}</td>
                  <td>{customerName}</td>
                  <td>{displayOrderId}</td>
                  <td>₹{payment.amount}</td>
                  <td>{payment.paymentMethod || "Razorpay"}</td>

                  <td>
                    <span
                      className={
                        isPaid
                          ? "status-badge active"
                          : "status-badge inactive"
                      }
                    >
                      {payment.status}
                    </span>
                  </td>

                  <td>{formatDate(payment.createdAt)}</td>

                  <td>
                    <FaEye
                      className="action-icon"
                      title={`Razorpay ID: ${payment.razorpayOrderId}`}
                      onClick={() =>
                        alert(
                          `Payment ID: ${payment._id}\nRazorpay Order: ${payment.razorpayOrderId}\nAmount: ₹${payment.amount}\nStatus: ${payment.status}`
                        )
                      }
                    />
                    <FaEdit
                      className="action-icon edit"
                      title="Toggle Paid / Pending"
                      onClick={() =>
                        onStatusChange &&
                        onStatusChange(
                          payment._id,
                          payment.status === "Paid" ? "Pending" : "Paid"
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

export default PaymentTable;