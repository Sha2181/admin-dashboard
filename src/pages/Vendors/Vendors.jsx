import { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader";
import SearchBar from "../../components/SearchBar";
import VendorTable from "../../components/VendorTable";
import api from "../../services/api";

function Vendors() {

    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchVendors = async () => {

            try {

                const response = await api.get("/vendors");
                setVendors(response.data);

            } catch (err) {

                setError("Failed to load vendors");

            } finally {

                setLoading(false);

            }

        };

        fetchVendors();

    }, []);

    if (loading) return <h3>Loading...</h3>;

    if (error) return <h3>{error}</h3>;

    return (

        <div>

            <PageHeader
                title="Vendors"
                description="Manage all laundry vendors."
                buttonText="+ Add Vendor"
            />

            <SearchBar placeholder="Search vendor..." />

            <VendorTable vendors={vendors} />

        </div>

    );

}

export default Vendors;