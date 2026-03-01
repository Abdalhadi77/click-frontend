import React from "react";

export default function Alert({ type="info", children }){
  const border = type === "danger" ? "rgba(255,91,106,.35)" : "rgba(91,140,255,.35)";
  const bg = type === "danger" ? "rgba(255,91,106,.12)" : "rgba(91,140,255,.12)";
  return (
    <div className="card" style={{borderColor: border, background: bg}}>
      {children}
    </div>
  );
}
