import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher.jsx";

export default function TopNav() {
  const { t } = useTranslation();

  return (
    <div className="nav">
      <div className="nav-inner">
        <div className="brand">
          <Link to="/">Click</Link>
          <span className="badge">{t("nav.appointments")}</span>
        </div>

        <div className="nav-links">
          <NavLink className="nav-link" to="/">
            {t("nav.home")}
          </NavLink>
          <NavLink className="nav-link" to="/auth/login">
            {t("nav.providerLogin")}
          </NavLink>
          <NavLink className="nav-link" to="/auth/register">
            {t("nav.createBusiness")}
          </NavLink>
        </div>

        <LanguageSwitcher />
      </div>
    </div>
  );
}
