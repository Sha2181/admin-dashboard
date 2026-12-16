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
        borderColor: "#2563eb",
        backgroundColor: "rgba(37,99,235,.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: true },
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