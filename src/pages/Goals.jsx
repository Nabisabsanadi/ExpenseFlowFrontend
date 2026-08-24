import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function Goals() {
  const [g, setG] = useState([]);
  const [f, setF] = useState({
    name: "",
    targetAmount: "",
    currentAmount: "",
    targetDate: "",
  });

  const load = async () => {
    try {
      const response = await api.get("/goals");
      setG(response.data);
    } catch (error) {
      console.error("Failed to load goals:", error);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e) => {
    e.preventDefault();

    try {
      await api.post("/goals", {
        ...f,
        targetAmount: Number(f.targetAmount),
        currentAmount: Number(f.currentAmount || 0),
      });

      setF({
        name: "",
        targetAmount: "",
        currentAmount: "",
        targetDate: "",
      });

      await load();
    } catch (error) {
      console.error("Failed to add goal:", error);
    }
  };

  return (
    <>
      <div className="title">
        <div>
          <h1>Savings Goals</h1>
          <p>Turn plans into progress</p>
        </div>
      </div>

      <form className="card form inline" onSubmit={add}>
        <input
          placeholder="Goal name"
          required
          value={f.name}
          onChange={(e) =>
            setF({ ...f, name: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Target"
          required
          value={f.targetAmount}
          onChange={(e) =>
            setF({ ...f, targetAmount: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Saved"
          value={f.currentAmount}
          onChange={(e) =>
            setF({ ...f, currentAmount: e.target.value })
          }
        />

        <input
          type="date"
          value={f.targetDate}
          onChange={(e) =>
            setF({ ...f, targetDate: e.target.value })
          }
        />

        <button type="submit">Add Goal</button>
      </form>

      <div className="cards">
        {g.map((x) => {
          const p =
            x.targetAmount > 0
              ? Math.min(
                  100,
                  Math.round(
                    (x.currentAmount / x.targetAmount) * 100
                  )
                )
              : 0;

          return (
            <div className="card" key={x._id}>
              <h3>{x.name}</h3>

              <p>
                Target ${Number(x.targetAmount || 0).toFixed(2)} /
                Saved ${Number(x.currentAmount || 0).toFixed(2)}
              </p>

              <div className="progress">
                <i style={{ width: `${p}%` }} />
              </div>

              <b>{p}%</b>
            </div>
          );
        })}
      </div>
    </>
  );
}