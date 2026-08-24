import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import api from "../services/api";

export default function Analytics() {
  const [d, setD] = useState(null);
  const [months, setMonths] = useState(6);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await api.get("/analytics", {
          params: { months },
        });

        setD(response.data);
      } catch (error) {
        console.error("Analytics fetch failed:", error);
      }
    };

    fetchAnalytics();
  }, [months]);

  if (!d) {
    return <div className="center">Loading analytics...</div>;
  }

  const map = {};

  d.monthly.forEach((x) => {
    const k = `${x._id.year}-${String(x._id.month).padStart(2, "0")}`;

    map[k] ??= {
      month: k,
      income: 0,
      expense: 0,
    };

    map[k][x._id.type.toLowerCase()] = x.total;
  });

  const chart = Object.values(map);

  return (
    <>
      <div className="title">
        <div>
          <h1>Analytics</h1>
          <p>Real transaction data</p>
        </div>

        <select
          value={months}
          onChange={(e) => setMonths(Number(e.target.value))}
        >
          <option value="1">Week/Month</option>
          <option value="3">3 Months</option>
          <option value="6">6 Months</option>
          <option value="12">Year</option>
        </select>
      </div>

      <div className="grid2">
        <div className="card">
          <h3>Income vs Expense</h3>

          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chart}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="income" />
                <Bar dataKey="expense" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3>Expense Categories</h3>

          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={d.categories}
                  dataKey="total"
                  nameKey="_id"
                  outerRadius={100}
                  label
                >
                  {d.categories.map((_, i) => (
                    <Cell key={i} />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
}