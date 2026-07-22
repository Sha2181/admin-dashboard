import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function OrderStatusChart() {

  const data = {
    labels: [
      "Completed",
      "Processing",
      "Pending",
      "Cancelled",
    ],

    datasets: [
      {
        data: [450, 180, 120, 50],

        backgroundColor: [
          "#22c55e",
          "#3b82f6",
          "#f59e0b",
          "#ef4444",
        ],
      },
    ],
  };

  return (
    <div className="chart-card">
      <h4>Order Status</h4>

      <Pie data={data} />
    </div>
  );
}

export default OrderStatusChart;