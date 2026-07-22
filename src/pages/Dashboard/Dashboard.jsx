import { useEffect, useState } from "react";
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
  const [stats, setStats] = useState({
    totalVendors: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0,
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const res = await api.get("/dashboard/stats");

      setStats({
        totalVendors: res.data.totalVendors,
        totalOrders: res.data.totalOrders,
        totalRevenue: res.data.totalRevenue,
        totalCustomers: res.data.totalCustomers || 0,
      });
    } catch (err) {
      console.error("Error fetching dashboard stats:", err);
    }
  };

  return (
    <div className="dashboard">
      <DashboardHeader />

      <div className="quick-actions">
        <QuickActionCard
          icon={<FaClipboardList />}
          title="New Order"
          subtitle="Create a new laundry order"
          color="#2563eb"
        />

        <QuickActionCard
          icon={<FaUsers />}
          title="Add Vendor"
          subtitle="Register a new vendor"
          color="#16a34a"
        />

        <QuickActionCard
          icon={<FaConciergeBell />}
          title="Add Service"
          subtitle="Create a new service"
          color="#f59e0b"
        />

        <QuickActionCard
          icon={<FaChartBar />}
          title="Reports"
          subtitle="View business reports"
          color="#dc2626"
        />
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
        <ChartCard />
        <OrderStatusChart />
        <TableCard />
      </div>
    </div>
  );
}

export default Dashboard;