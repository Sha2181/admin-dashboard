import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

function VendorTable({ vendors }) {

    

    return (

        <div className="table-card">

            <table>

                <thead>

                    <tr>

                        <th>Vendor</th>
                        <th>Owner</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>City</th>
                        <th>Commission</th>
                        <th>Status</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {vendors.map((vendor) => (

                        <tr key={vendor.id}>
                            <td>{vendor.businessName}</td>
                            <td>{vendor.userId?.name || "-"}</td>
                            <td>{vendor.userId?.phone || "-"}</td>
                            <td>{vendor.userId?.email || "-"}</td>
                            <td>{vendor.city}</td>
                            <td>{vendor.commissionRate * 100}%</td>
                            <td> <span
                                className={`status-badge ${
                                  vendor.isVerified ? "active" : "inactive"
                                 }`}
                                 >
                                   {vendor.isVerified ? "Verified" : "Pending"}
                                 </span></td>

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

export default VendorTable;