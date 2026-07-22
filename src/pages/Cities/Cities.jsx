import PageHeader from "../../components/PageHeader";
import SearchBar from "../../components/SearchBar";
import CityTable from "../../components/CityTable";

function Cities() {

    return (

        <div>

            <PageHeader
                title="Cities"
                description="Manage all supported service cities."
                buttonText="+ Add City"
            />

            <SearchBar
                placeholder="Search city..."
            />

            <CityTable />

        </div>

    );

}

export default Cities;