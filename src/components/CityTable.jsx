import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

function CityTable({ cities = [], onEdit, onDelete }) {
  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            <th>City</th>
            <th>State</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {cities.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center", padding: "16px" }}>
                No cities found.
              </td>
            </tr>
          ) : (
            cities.map((city) => (
              <tr key={city._id || city.id}>
                <td>{city.city}</td>
                <td>{city.state}</td>

                <td>
                  <span
                    className={
                      city.status === "Active"
                        ? "status-badge active"
                        : "status-badge inactive"
                    }
                  >
                    {city.status}
                  </span>
                </td>

                <td>
                  <FaEye
                    className="action-icon"
                    title="View City"
                    onClick={() =>
                      alert(
                        `City: ${city.city}\nState: ${city.state}\nStatus: ${city.status}`
                      )
                    }
                  />
                  <FaEdit
                    className="action-icon edit"
                    title="Edit City"
                    onClick={() => onEdit && onEdit(city)}
                  />
                  <FaTrash
                    className="action-icon delete"
                    title="Delete City"
                    onClick={() => onDelete && onDelete(city._id)}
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

export default CityTable;