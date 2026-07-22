import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

function OrderTable({ orders }) {

    return(

        <div className="table-card">

            <table>

                <thead>

                    <tr>

                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Vendor</th>
                        <th>Service</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Actions</th>

                    </tr>

                </thead>
<tbody>

{orders.map((order)=>(

<tr key={order._id}>

<td>{order._id.slice(-6).toUpperCase()}</td>

<td>{order.customerId?.name}</td>

<td>{order.vendorId?.businessName}</td>

<td>₹{order.totalAmount}</td>

<td>

<span
className={
order.paymentStatus==="Paid"
? "status-badge active"
: "status-badge inactive"
}
>

{order.paymentStatus}

</span>

</td>

<td>{order.orderStatus}</td>

<td>{order.pickupDate}</td>

<td>

<FaEye className="action-icon"/>

<FaEdit className="action-icon edit"/>

<FaTrash className="action-icon delete"/>

</td>

</tr>

))}

</tbody>

            </table>

        </div>

    );

}

export default OrderTable;