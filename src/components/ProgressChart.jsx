import { LineChart, Line, XAxis, Tooltip, YAxis } from "recharts";

export default function ProgressChart({ contributions }) {
  
  const chartData = contributions.map(c => ({
    date: new Date(c.date).toLocaleDateString("en-IN"),
    amount: c.amount
  }));

  return (
    <div className="chart-box">
      <h3>Contribution History</h3>

      <LineChart width={600} height={260} data={chartData}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line dataKey="amount" stroke="#22c55e" strokeWidth="3" />
      </LineChart>
    </div>
  );
}
