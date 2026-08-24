import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import api from "../services/api";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  const [d, setD] = useState(null);
  const [b, setB] = useState(null);

  useEffect(() => {
    Promise.all([
      api.get("/analytics/dashboard"),
      api.get("/budgets"),
    ]).then(([a, c]) => {
      setD(a.data);
      setB(c.data);
    });
  }, []);

  if (!d) {
    return <div className="center">Loading dashboard...</div>;
  }

  const used = b?.budget?.amount
    ? Math.round((b.spent / b.budget.amount) * 100)
    : 0;

  return (
    <>
      <div className="title">
        <div>
          <h1>Dashboard</h1>
          <p>Your financial snapshot</p>
        </div>
      </div>

      <section className="stats">
        <StatCard
          title="Total Balance"
          value={`₹${d.balance.toFixed(2)}`}
        />

        <StatCard
          title="Total Income"
          value={`₹${d.income.toFixed(2)}`}
          kind="income"
        />

        <StatCard
          title="Total Expenses"
          value={`₹${d.expense.toFixed(2)}`}
          kind="expense"
        />

        <StatCard
          title="Budget Used"
          value={`${used}%`}
        />
      </section>

      <section className="grid2">
        <div className="card">
          <h3>Recent Transactions</h3>

          {d.recent.length ? (
            d.recent.map((x) => (
              <div className="row" key={x._id}>
                <span>
                  {x.category}
                  <small>{x.note || x.account?.name}</small>
                </span>

                <b
                  className={
                    x.type === "Income"
                      ? "income"
                      : "expense"
                  }
                >
                  {x.type === "Income" ? "+" : "-"}₹
                  {x.amount.toFixed(2)}
                </b>
              </div>
            ))
          ) : (
            <div className="empty">
              No transactions yet.
            </div>
          )}
        </div>

        <div className="card">
          <h3>Budget</h3>

          <div className="progress">
            <i
              style={{
                width: `${Math.min(100, used)}%`,
              }}
            />
          </div>

          <p>
            {used}% of ₹
            {Number(
              b?.budget?.amount || 0
            ).toFixed(2)}{" "}
            used
          </p>

          {used >= 100 && (
            <div className="error">
              Budget exceeded by ₹
              {(
                b.spent - b.budget.amount
              ).toFixed(2)}
            </div>
          )}

          {used >= 90 && used < 100 && (
            <div className="warning">
              You have used 90%+ of your budget.
            </div>
          )}
        </div>
      </section>
    </>
  );
}