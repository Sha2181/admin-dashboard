import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

function CityTable() {

    const cities = [

        {
            id:1,
            city:"Hyderabad",
            state:"Telangana",
            status:"Active"
        },

        {
            id:2,
            city:"Warangal",
            state:"Telangana",
            status:"Active"
        },

        {
            id:3,
            city:"Nalgonda",
            state:"Telangana",
            status:"Inactive"
        }

    ];

    return(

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

                    {cities.map(city => (

                        <tr key={city.id}>

                            <td>{city.city}</td>

                            <td>{city.state}</td>

                            <td>

                                <span
                                    className={
                                        city.status==="Active"
                                        ? "status-badge active"
                                        : "status-badge inactive"
                                    }
                                >
                                    {city.status}
                                </span>

                            </td>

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

export default CityTable;