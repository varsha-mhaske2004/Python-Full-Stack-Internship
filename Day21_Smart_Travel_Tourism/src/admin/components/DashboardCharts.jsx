
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

import destinationsData from "../../data/destinations.json";
import packagesData from "../../data/packages.json";

function DashboardCharts() {

  // Get updated destinations from LocalStorage
  const destinations =
    JSON.parse(localStorage.getItem("adminDestinations")) || destinationsData;

  // Get updated packages from LocalStorage
  const packages =
    JSON.parse(localStorage.getItem("adminPackages")) || packagesData;

  // Count destinations by category
  const destinationCategoryData = Object.values(
    destinations.reduce((acc, destination) => {
      const category = destination.category || "Other";

      if (!acc[category]) {
        acc[category] = { category, count: 0 };
      }

      acc[category].count++;

      return acc;
    }, {})
  );

  // Count packages by availability status
  const packageStatusData = Object.values(
    packages.reduce((acc, pkg) => {
      const status = pkg.status || "Not Set";

      if (!acc[status]) {
        acc[status] = { status, count: 0 };
      }

      acc[status].count++;

      return acc;
    }, {})
  );

  const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#dc2626", "#9333ea", "#0891b2"];

  return (
    <div className="dashboard-charts-grid">

      <div className="dashboard-chart-card">
        <h3>Destinations by Category</h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={destinationCategoryData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis allowDecimals={false} />
            <Tooltip />

            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {destinationCategoryData.map((entry, index) => (
                <Cell
                  key={entry.category}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="dashboard-chart-card">
        <h3>Packages by Availability</h3>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={packageStatusData}
              dataKey="count"
              nameKey="status"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {packageStatusData.map((entry, index) => (
                <Cell
                  key={entry.status}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default DashboardCharts;
