import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

function ChartCard({ monthlyRevenue = [] }) {
  const labels =
    monthlyRevenue.length > 0
      ? monthlyRevenue.map((item) => item.month)
      : ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  const values =
    monthlyRevenue.length > 0
      ? monthlyRevenue.map((item) => item.revenue)
      : [0, 0, 0, 0, 0, 0];

  const data = {
    labels,
    datasets: [
      {
        label: "Revenue (₹)",
        data: values,
        borderColor: "#10b981",
        backgroundColor: "rgba(16, 185, 129, 0.18)",
        pointBackgroundColor: "#059669",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 4,
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        labels: {
          color: "#0f3d2a",
          font: { weight: "600" },
        },
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(16, 185, 129, 0.08)" },
        ticks: { color: "#4b6b5c" },
      },
      y: {
        grid: { color: "rgba(16, 185, 129, 0.1)" },
        ticks: { color: "#4b6b5c" },
      },
    },
  };

  return (
    <div className="chart-card">
      <h4>Revenue Overview</h4>
      <Line data={data} options={options} />
    </div>
  );
}

export default ChartCard;