import { useEffect, useState } from "react";
import api from "../../services/api";
import PageHeader from "../../components/PageHeader";
import SearchBar from "../../components/SearchBar";
import OrderTable from "../../components/OrderTable";

function Orders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchOrders = async () => {

            try {

                const response = await api.get("/orders");
                setOrders(response.data);

            } catch (err) {

                console.error(err);
                setError("Failed to load orders");

            } finally {

                setLoading(false);

            }

        };

        fetchOrders();

    }, []);

    if (loading) return <h3>Loading...</h3>;

    if (error) return <h3>{error}</h3>;

    return (

        <div>

            <PageHeader
                title="Orders"
                description="Manage customer laundry orders."
                buttonText="+ New Order"
            />

            <SearchBar placeholder="Search order..." />

            <OrderTable orders={orders} />

        </div>

    );

}

export default Orders;