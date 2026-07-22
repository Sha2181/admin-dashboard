function TableCard() {

    const orders = [

        {
            id: "#1001",
            customer: "Rahul",
            service: "Wash & Fold",
            status: "Completed",
            amount: "₹250"
        },

        {
            id: "#1002",
            customer: "Priya",
            service: "Dry Cleaning",
            status: "Processing",
            amount: "₹480"
        },

        {
            id: "#1003",
            customer: "Kiran",
            service: "Ironing",
            status: "Pending",
            amount: "₹120"
        },

        {
            id: "#1004",
            customer: "Sneha",
            service: "Premium Wash",
            status: "Completed",
            amount: "₹350"
        }

    ];

    return (

        <div className="table-card">

            <h4>Recent Orders</h4>

            <table>

                <thead>

                    <tr>

                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Service</th>
                        <th>Status</th>
                        <th>Amount</th>

                    </tr>

                </thead>

                <tbody>

                    {orders.map(order => (

                        <tr key={order.id}>

                            <td>{order.id}</td>

                            <td>{order.customer}</td>

                            <td>{order.service}</td>

                            <td>{order.status}</td>

                            <td>{order.amount}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default TableCard;