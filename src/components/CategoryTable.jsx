import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

function CategoryTable({ categories }) {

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

                    {categories.map((category) => (

                        <tr key={category._id}>

                            <td>{category.name}</td>

                            <td>{category.description}</td>

                            <td>

                                <span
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

export default CategoryTable;