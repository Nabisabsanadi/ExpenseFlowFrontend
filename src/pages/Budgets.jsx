import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function Budgets() {
  const [d, setD] = useState(null);
  const [amount, setAmount] = useState("");

  const load = async () => {
    try {
      const response = await api.get("/budgets");

      setD(response.data);
      setAmount(response.data.budget.amount);
    } catch (error) {
      console.error("Failed to load budgets:", error);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (!d) {
    return <div className="center">Loading...</div>;
  }

  const pct = d.budget.amount
    ? Math.round((d.spent / d.budget.amount) * 100)
    : 0;

  const save = async () => {
    try {
      await api.put("/budgets", {
        amount: Number(amount),
        categoryBudgets: d.budget.categoryBudgets,
      });

      await load();
    } catch (error) {
      console.error("Failed to save budget:", error);
    }
  };

  return (
    <>
      <div className="title">
        <div>
          <h1>Budgets</h1>
          <p>Keep spending under control</p>
        </div>
      </div>

      <div className="card form">
        <label>
          Monthly overall budget

          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>

        <button onClick={save}>Save Budget</button>

        <div className="progress">
          <i style={{ width: `${Math.min(100, pct)}%` }} />
        </div>

        <b>
          {pct}% used — ₹{Number(d.spent || 0).toFixed(2)} spent
        </b>

        {pct >= 50 && (
          <div className={pct >= 100 ? "error" : "warning"}>
            {pct >= 100
              ? `Budget exceeded by ₹${(
                  d.spent - d.budget.amount
                ).toFixed(2)}`
              : `You have used ${pct}% of your monthly budget.`}
          </div>
        )}
      </div>

      <div className="card">
        <h3>Category spending</h3>

        {d.byCategory.map((x) => (
          <div className="row" key={x._id}>
            <span>{x._id}</span>
            <b>₹{Number(x.total || 0).toFixed(2)}</b>
          </div>
        ))}
      </div>
    </>
  );
}