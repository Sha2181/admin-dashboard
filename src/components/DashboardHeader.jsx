function DashboardHeader() {

    const today = new Date();

    const formattedDate = today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <div className="dashboard-header">

            <div>

                <h2>👋 Welcome Back, Admin</h2>

                <p>
                    Laundry Management Dashboard
                </p>

            </div>

            <div className="dashboard-date">

                {formattedDate}

            </div>

        </div>
    );

}

export default DashboardHeader;