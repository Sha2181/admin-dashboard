import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

function ServiceTable({ services = [], onEdit, onDelete }) {
  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            <th>Service</th>
            <th>Vendor</th>
            <th>Price</th>
            <th>Duration</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {services.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: "16px" }}>
                No services found.
              </td>
            </tr>
          ) : (
            services.map((service) => (
              <tr key={service._id}>
                <td>{service.name}</td>
                <td>{service.vendorId?.businessName || "-"}</td>
                <td>₹{service.price}</td>
                <td>{service.duration} mins</td>

                <td>
                  <FaEye
                    className="action-icon"
                    title="View Service"
                    onClick={() =>
                      alert(
                        `Service: ${service.name}\nVendor: ${
                          service.vendorId?.businessName || "-"
                        }\nPrice: ₹${service.price}\nDuration: ${
                          service.duration
                        } mins`
                      )
                    }
                  />
                  <FaEdit
                    className="action-icon edit"
                    title="Edit Service"
                    onClick={() => onEdit && onEdit(service)}
                  />
                  <FaTrash
                    className="action-icon delete"
                    title="Delete Service"
                    onClick={() => onDelete && onDelete(service._id)}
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

export default ServiceTable;