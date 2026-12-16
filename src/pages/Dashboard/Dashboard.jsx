import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import {
  FaUsers,
  FaClipboardList,
  FaMoneyBillWave,
  FaUserFriends,
  FaConciergeBell,
  FaChartBar,
} from "react-icons/fa";

import QuickActionCard from "../../components/QuickActionCard";
import DashboardCard from "../../components/DashboardCard";
import ChartCard from "../../components/ChartCard";
import OrderStatusChart from "../../components/OrderStatusChart";
import TableCard from "../../components/TableCard";
import DashboardHeader from "../../components/DashboardHeader";

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalVendors: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0,
    statusCounts: { completed: 0, processing: 0, pending: 0, cancelled: 0 },
    monthlyRevenue: [],
    recentOrders: [],
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const res = await api.get("/dashboard/stats");
      setStats({
        totalVendors: res.data.totalVendors || 0,
        totalOrders: res.data.totalOrders || 0,
        totalRevenue: res.data.totalRevenue || 0,
        totalCustomers: res.data.totalCustomers || 0,
        statusCounts: res.data.statusCounts || {
          completed: 0,
          processing: 0,
          pending: 0,
          cancelled: 0,
        },
        monthlyRevenue: res.data.monthlyRevenue || [],
        recentOrders: res.data.recentOrders || [],
      });
    } catch (err) {
      console.error("Error fetching dashboard stats:", err);
    }
  };

  return (
    <div className="dashboard">
      <DashboardHeader />

      <div className="quick-actions">
        <div onClick={() => navigate("/orders")} style={{ cursor: "pointer" }}>
          <QuickActionCard
            icon={<FaClipboardList />}
            title="New Order"
            subtitle="Create a new laundry order"
            color="#2563eb"
          />
        </div>

        <div onClick={() => navigate("/vendors")} style={{ cursor: "pointer" }}>
          <QuickActionCard
            icon={<FaUsers />}
            title="Add Vendor"
            subtitle="Register a new vendor"
            color="#16a34a"
          />
        </div>

        <div onClick={() => navigate("/services")} style={{ cursor: "pointer" }}>
          <QuickActionCard
            icon={<FaConciergeBell />}
            title="Add Service"
            subtitle="Create a new service"
            color="#f59e0b"
          />
        </div>

        <div onClick={() => navigate("/reports")} style={{ cursor: "pointer" }}>
          <QuickActionCard
            icon={<FaChartBar />}
            title="Reports"
            subtitle="View business reports"
            color="#dc2626"
          />
        </div>
      </div>

      <div className="dashboard-cards">
        <DashboardCard
          title="Total Vendors"
          value={stats.totalVendors}
          icon={<FaUsers />}
          color="#2563eb"
        />
        <DashboardCard
          title="Total Orders"
          value={stats.totalOrders}
          icon={<FaClipboardList />}
          color="#f59e0b"
        />
        <DashboardCard
          title="Revenue"
          value={`₹${stats.totalRevenue}`}
          icon={<FaMoneyBillWave />}
          color="#16a34a"
        />
        <DashboardCard
          title="Customers"
          value={stats.totalCustomers}
          icon={<FaUserFriends />}
          color="#dc2626"
        />
      </div>

      <div className="dashboard-chart-grid">
        <ChartCard monthlyRevenue={stats.monthlyRevenue} />
        <OrderStatusChart statusCounts={stats.statusCounts} />
        <TableCard orders={stats.recentOrders} />
      </div>
    </div>
  );
}

export default Dashboard;