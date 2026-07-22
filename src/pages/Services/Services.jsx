import { useEffect, useState } from "react";
import api from "../../services/api";
import PageHeader from "../../components/PageHeader";
import SearchBar from "../../components/SearchBar";
import ServiceTable from "../../components/ServiceTable";

function Services() {

    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchServices = async () => {

            try {

                const response = await api.get("/services");
                setServices(response.data);

            } catch (err) {

                console.error(err);
                setError("Failed to load services");

            } finally {

                setLoading(false);

            }

        };

        fetchServices();

    }, []);

    if (loading) return <h3>Loading...</h3>;
    if (error) return <h3>{error}</h3>;

    return (
        <div>

            <PageHeader
                title="Services"
                description="Manage all laundry services."
                buttonText="+ Add Service"
            />

            <SearchBar placeholder="Search service..." />

            <ServiceTable services={services} />

        </div>
    );
}

export default Services;