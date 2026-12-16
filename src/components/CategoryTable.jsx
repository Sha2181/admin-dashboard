import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

function CategoryTable({
  categories = [],
  onEdit,
  onDelete,
  onToggleStatus,
}) {
  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Description</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {categories.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center", padding: "16px" }}>
                No categories found.
              </td>
            </tr>
          ) : (
            categories.map((category) => (
              <tr key={category._id}>
                <td>{category.name}</td>
                <td>{category.description || "-"}</td>
                <td>
                  <span
                    onClick={() =>
                      onToggleStatus && onToggleStatus(category)
                    }
                    title="Click to toggle Active / Inactive"
                    style={{ cursor: "pointer" }}
                    className={
                      category.isActive
                        ? "status-badge active"
                        : "status-badge inactive"
                    }
                  >
                    {category.isActive ? "Active" : "Inactive"}
                  </span>
                </td>

                <td>
                  <FaEye
                    className="action-icon"
                    title="View Category"
                    onClick={() =>
                      alert(
                        `Category: ${category.name}\nDescription: ${
                          category.description || "-"
                        }\nStatus: ${category.isActive ? "Active" : "Inactive"}`
                      )
                    }
                  />
                  <FaEdit
                    className="action-icon edit"
                    title="Edit Category"
                    onClick={() => onEdit && onEdit(category)}
                  />
                  <FaTrash
                    className="action-icon delete"
                    title="Delete Category"
                    onClick={() => onDelete && onDelete(category._id)}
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

export default CategoryTable;