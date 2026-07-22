import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

function ServiceTable({ services }) {


    return (

        <div className="table-card">

            <table>

                <thead>

                    <tr>

                        <th>Service</th>
                        <th>Vender</th>
                        <th>Price</th>
                        <th>Duration</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>
                      {services.map((service) => (
                      <tr key={service._id}>
                        <td>{service.name}</td>
                        <td>{service.vendorId?.businessName || "-"}</td>
                        <td>₹{service.price}</td>
                        <td>{service.duration} mins</td>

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

export default ServiceTable;