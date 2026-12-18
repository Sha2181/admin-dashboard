import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

function OrderStatusChart({
  statusCounts = { completed: 0, processing: 0, pending: 0, cancelled: 0 },
}) {
  const {
    completed = 0,
    processing = 0,
    pending = 0,
    cancelled = 0,
  } = statusCounts;

  const total = completed + processing + pending + cancelled;

  const data = {
    labels: ["Completed", "Processing", "Pending", "Cancelled"],
    datasets: [
      {
        data: total > 0 ? [completed, processing, pending, cancelled] : [1, 1, 1, 1],
        backgroundColor: [
          "#10b981", // Completed (Emerald)
          "#14b8a6", // Processing (Teal)
          "#f59e0b", // Pending (Amber)
          "#e11d48", // Cancelled (Coral)
        ],
        borderColor: "rgba(255, 255, 255, 0.9)",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#0f3d2a",
          usePointStyle: true,
          padding: 16,
          font: { weight: "600" },
        },
      },
    },
  };

  return (
    <div className="chart-card">
      <h4>Order Status</h4>
      <Pie data={data} options={options} />
    </div>
  );
}

export default OrderStatusChart;