import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function Accounts() {
  const [a, setA] = useState([]);
  const [name, setName] = useState("");
  const [type, setType] = useState("Cash");

  const load = async () => {
    try {
      const response = await api.get("/accounts");
      setA(response.data);
    } catch (error) {
      console.error("Failed to load accounts:", error);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const add = async () => {
    if (!name.trim()) return;

    try {
      await api.post("/accounts", {
        name,
        type,
      });

      setName("");
      await load();
    } catch (error) {
      console.error("Failed to add account:", error);
    }
  };

  return (
    <>
      <div className="title">
        <div>
          <h1>Accounts & Wallets</h1>
          <p>Track balances separately</p>
        </div>
      </div>

      <div className="card form inline">
        <input
          placeholder="Account name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          {[
            "Cash",
            "Bank Account",
            "Credit Card",
            "Wallet",
            "Savings",
          ].map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>

        <button onClick={add}>Add</button>
      </div>

      <div className="cards">
        {a.map((x) => (
          <div className="card" key={x._id}>
            <small>{x.type}</small>
            <h2>{x.name}</h2>
            <strong>
              ₹{Number(x.balance || 0).toFixed(2)}
            </strong>
          </div>
        ))}
      </div>
    </>
  );
}