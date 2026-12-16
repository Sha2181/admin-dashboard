import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

function VendorTable({ vendors = [], onEdit, onDelete, onToggleVerify }) {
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
          {vendors.length === 0 ? (
            <tr>
              <td colSpan="8" style={{ textAlign: "center", padding: "16px" }}>
                No vendors found.
              </td>
            </tr>
          ) : (
            vendors.map((vendor) => (
              <tr key={vendor._id}>
                <td>{vendor.businessName}</td>
                <td>{vendor.userId?.name || "-"}</td>
                <td>{vendor.userId?.phone || "-"}</td>
                <td>{vendor.userId?.email || "-"}</td>
                <td>{vendor.city || "-"}</td>
                <td>{Math.round((vendor.commissionRate ?? 0.2) * 100)}%</td>
                <td>
                  <span
                    onClick={() => onToggleVerify && onToggleVerify(vendor)}
                    title="Click to toggle Verified / Pending"
                    style={{ cursor: "pointer" }}
                    className={`status-badge ${
                      vendor.isVerified ? "active" : "inactive"
                    }`}
                  >
                    {vendor.isVerified ? "Verified" : "Pending"}
                  </span>
                </td>

                <td>
                  <FaEye
                    className="action-icon"
                    title="View Vendor Details"
                    onClick={() =>
                      alert(
                        `Business: ${vendor.businessName}\nOwner: ${
                          vendor.userId?.name || "-"
                        }\nCity: ${vendor.city || "-"}\nEarnings: ₹${
                          vendor.earnings || 0
                        }\nStatus: ${vendor.isVerified ? "Verified" : "Pending"}`
                      )
                    }
                  />
                  <FaEdit
                    className="action-icon edit"
                    title="Edit Vendor"
                    onClick={() => onEdit && onEdit(vendor)}
                  />
                  <FaTrash
                    className="action-icon delete"
                    title="Delete Vendor"
                    onClick={() => onDelete && onDelete(vendor._id)}
                  />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default VendorTable;