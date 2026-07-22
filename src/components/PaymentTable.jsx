import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

function PaymentTable() {

    const payments = [
        {
            id: "PAY001",
            customer: "Rahul",
            orderId: "ORD1001",
            amount: "₹250",
            method: "UPI",
            status: "Success",
            date: "20 Jul 2026"
        },
        {
            id: "PAY002",
            customer: "Priya",
            orderId: "ORD1002",
            amount: "₹480",
            method: "Card",
            status: "Pending",
            date: "20 Jul 2026"
        },
        {
            id: "PAY003",
            customer: "Kiran",
            orderId: "ORD1003",
            amount: "₹120",
            method: "Cash",
            status: "Failed",
            date: "19 Jul 2026"
        }
    ];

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

                    {payments.map((payment) => (

                        <tr key={payment.id}>

                            <td>{payment.id}</td>
                            <td>{payment.customer}</td>
                            <td>{payment.orderId}</td>
                            <td>{payment.amount}</td>
                            <td>{payment.method}</td>

                            <td>
                                <span
                                    className={
                                        payment.status === "Success"
                                            ? "status-badge active"
                                            : "status-badge inactive"
                                    }
                                >
                                    {payment.status}
                                </span>
                            </td>

                            <td>{payment.date}</td>

                            <td>
                                <FaEye className="action-icon" />
                                <FaEdit className="action-icon edit" />
                                <FaTrash className="action-icon delete" />
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>
        </div>
    );
}

export default PaymentTable;