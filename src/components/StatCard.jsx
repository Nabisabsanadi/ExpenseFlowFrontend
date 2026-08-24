import React from "react";

export default function StatCard({ title, value, kind }) {
  return (
    <div className="card stat">
      <small>{title}</small>
      <strong className={kind || ""}>{value}</strong>
    </div>
  );
}