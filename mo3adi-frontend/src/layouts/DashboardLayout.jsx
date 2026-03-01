import React from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { clearTokens } from "../utils/authStorage";

function Item({ to, children }) {
  return (
    <NavLink
      to={to}
      end={to === "/dashboard"}
      className="nav-link"
      style={({ isActive }) => ({
        background: isActive ? "rgba(255,255,255,.06)" : "transparent",
        color: isActive ? "var(--text)" : "var(--muted)",
        display: "block",
        padding: "10px 12px",
        borderRadius: 14,
      })}
    >
      {children}
    </NavLink>
  );
}

export default function DashboardLayout() {
  const { t } = useTranslation();
  const nav = useNavigate();

  const logout = () => {
    clearTokens();
    nav("/", { replace: true });
  };

  return (
    <div className="container">
      <div className="row">
        <aside className="card" style={{ minWidth: 260 }}>
          <div className="h2">{t("dashboard.title")}</div>
          <div className="p" style={{ marginBottom: 12 }}>
            {t("dashboard.welcomeDesc")}
          </div>

          <div className="grid" style={{ gap: 10 }}>
            <Item to="/dashboard">{t("dashboard.overview")}</Item>
            <Item to="/dashboard/services">{t("dashboard.services")}</Item>
            <Item to="/dashboard/availability">{t("dashboard.availability")}</Item>
            <Item to="/dashboard/closures">{t("dashboard.closures")}</Item>
            <Item to="/dashboard/appointments">{t("dashboard.appointments")}</Item>
            <Item to="/dashboard/blocklist">{t("dashboard.blocklist")}</Item>
            <Item to="/dashboard/subscription">{t("dashboard.subscription")}</Item>
            <Item to="/dashboard/settings">{t("dashboard.settings")}</Item>
          </div>

          <div style={{ marginTop: 14 }}>
            <button className="btn btn-danger" onClick={logout}>
              {t("common.logout")}
            </button>
          </div>
        </aside>

        <main style={{ flex: 1 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
