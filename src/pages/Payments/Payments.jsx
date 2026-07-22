import PageHeader from "../../components/PageHeader";
import SearchBar from "../../components/SearchBar";
import PaymentTable from "../../components/PaymentTable";

function Payments() {

    return (

        <div>

            <PageHeader
                title="Payments"
                description="Manage customer payment transactions."
                buttonText="+ New Payment"
            />

            <SearchBar
                placeholder="Search payment..."
            />

            <PaymentTable />

        </div>

    );

}

export default Payments;