import { useCallback, useEffect, useState } from "react";
import {
  FaMoneyBillWave,
  FaPercentage,
  FaStore,
  FaShoppingBag,
} from "react-icons/fa";
import PageHeader from "../../components/PageHeader";
import DashboardCard from "../../components/DashboardCard";
import api from "../../services/api";

function Reports() {
  const [report, setReport] = useState({
    summary: {
      totalOrders: 0,
      grossRevenue: 0,
      totalCommission: 0,
      totalVendorPayout: 0,
      averageOrderValue: 0,
    },
    vendorBreakdown: [],
    serviceBreakdown: [],
    orders: [],
  });
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchReport = useCallback(async (start = "", end = "") => {
    try {
      setLoading(true);
      const params = {};
      if (start) params.startDate = start;
      if (end) params.endDate = end;

      const res = await api.get("/reports", { params });
      setReport(res.data);
    } catch (err) {
      console.error("Failed to fetch report:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReport();
  }, [fetchReport]);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchReport(startDate, endDate);
  };

  const handleReset = () => {
    setStartDate("");
    setEndDate("");
    fetchReport("", "");
  };

  const handleExportCSV = () => {
    if (!report.orders || report.orders.length === 0) {
      alert("No order records available to export.");
      return;
    }

    const headers = [
      "Order ID",
      "Date",
      "Customer",
      "Vendor",
      "City",
      "Total Amount",
      "Commission",
      "Vendor Payout",
      "Payment Status",
      "Order Status",
    ];

    const rows = report.orders.map((o) => [
      `#${o._id.slice(-5).toUpperCase()}`,
      new Date(o.createdAt).toLocaleDateString("en-IN"),
      `"${o.customerId?.name || "Customer"}"`,
      `"${o.vendorId?.businessName || "Vendor"}"`,
      `"${o.vendorId?.city || "-"}"`,
      o.totalAmount || 0,
      o.commissionAmount || 0,
      o.vendorAmount || 0,
      o.paymentStatus || "Pending",
      o.orderStatus || "Pending",
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `laundry_business_report_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <div onClick={handleExportCSV}>
        <PageHeader
          title="Reports"
          description="Revenue, vendor payouts, and service analytics."
          buttonText="Export CSV"
        />
      </div>

      {/* Date Range Filter Bar */}
      <form
        onSubmit={handleFilter}
        style={{
          display: "flex",
          gap: "12px",
          alignItems: "center",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <label style={{ marginRight: "6px", fontWeight: 500 }}>From:</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={{ padding: "8px", borderRadius: "6px", border: "1px solid #cbd5e1" }}
          />
        </div>

        <div>
          <label style={{ marginRight: "6px", fontWeight: 500 }}>To:</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            style={{ padding: "8px", borderRadius: "6px", border: "1px solid #cbd5e1" }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "8px 16px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Apply Filter
        </button>

        {(startDate || endDate) && (
          <button
            type="button"
            onClick={handleReset}
            style={{
              padding: "8px 14px",
              background: "#e2e8f0",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Reset
          </button>
        )}
      </form>

      {loading ? (
        <h3>Loading report...</h3>
      ) : (
        <>
          {/* Summary KPI Cards */}
          <div className="dashboard-cards" style={{ marginBottom: "24px" }}>
            <DashboardCard
              title="Gross Revenue"
              value={`₹${report.summary.grossRevenue}`}
              icon={<FaMoneyBillWave />}
              color="#16a34a"
            />
            <DashboardCard
              title="Platform Commission"
              value={`₹${report.summary.totalCommission}`}
              icon={<FaPercentage />}
              color="#2563eb"
            />
            <DashboardCard
              title="Vendor Payouts"
              value={`₹${report.summary.totalVendorPayout}`}
              icon={<FaStore />}
              color="#f59e0b"
            />
            <DashboardCard
              title="Avg. Order Value"
              value={`₹${report.summary.averageOrderValue}`}
              icon={<FaShoppingBag />}
              color="#dc2626"
            />
          </div>

          {/* Vendor Revenue Breakdown Table */}
          <div className="table-card" style={{ marginBottom: "24px" }}>
            <h4 style={{ marginBottom: "12px" }}>Vendor Performance Breakdown</h4>
            <table>
              <thead>
                <tr>
                  <th>Vendor</th>
                  <th>City</th>
                  <th>Orders</th>
                  <th>Gross Revenue</th>
                  <th>Commission</th>
                  <th>Net Payout</th>
                </tr>
              </thead>
              <tbody>
                {report.vendorBreakdown.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: "center", padding: "14px" }}>
                      No vendor data for selected range.
                    </td>
                  </tr>
                ) : (
                  report.vendorBreakdown.map((v) => (
                    <tr key={v._id}>
                      <td>{v.businessName}</td>
                      <td>{v.city}</td>
                      <td>{v.ordersCount}</td>
                      <td>₹{v.revenue}</td>
                      <td>₹{v.commission}</td>
                      <td>₹{v.vendorPayout}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Service Popularity Breakdown Table */}
          <div className="table-card">
            <h4 style={{ marginBottom: "12px" }}>Service Demand Breakdown</h4>
            <table>
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Unit Price</th>
                  <th>Orders</th>
                  <th>Total Items / Qty</th>
                  <th>Est. Revenue</th>
                </tr>
              </thead>
              <tbody>
                {report.serviceBreakdown.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center", padding: "14px" }}>
                      No service data for selected range.
                    </td>
                  </tr>
                ) : (
                  report.serviceBreakdown.map((s) => (
                    <tr key={s._id}>
                      <td>{s.serviceName}</td>
                      <td>₹{s.unitPrice}</td>
                      <td>{s.ordersCount}</td>
                      <td>{s.totalQuantity}</td>
                      <td>₹{s.estimatedRevenue}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

export default Reports;