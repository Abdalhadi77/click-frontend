import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Landing() {
  const { t } = useTranslation();

  return (
    <div
      className="container"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      <div
        className="card"
        style={{
          padding: 32,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <div style={{ maxWidth: 750 }}>
          <div className="h1">{t("landing.title")}</div>
          <p className="p">{t("landing.desc")}</p>
        </div>

        <div
          className="kpis"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div className="kpi">✅ {t("landing.kpi1")}</div>
          <div className="kpi">📅 {t("landing.kpi2")}</div>
          <div className="kpi">🚫 {t("landing.kpi3")}</div>
          <div className="kpi">💳 {t("landing.kpi4")}</div>
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
          <Link className="btn btn-primary" to="/auth/register">
            {t("landing.ctaRegister")}
          </Link>
          <Link className="btn" to="/auth/login">
            {t("landing.ctaLogin")}
          </Link>
          {/*<Link className="btn" to="/book/demo-provider">
            {t("landing.ctaDemo")}
          </Link>*/}
        </div>
      </div>

      <div className="grid grid3" style={{ marginTop: 10, gap: 18 }}>
        <div className="card" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="h2">{t("landing.step1Title")}</div>
          <p className="p">{t("landing.step1Desc")}</p>
        </div>
        <div className="card" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="h2">{t("landing.step2Title")}</div>
          <p className="p">
            {t("landing.step2Desc")} <span className="badge">/book/your-slug</span>
          </p>
        </div>
        <div className="card" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="h2">{t("landing.step3Title")}</div>
          <p className="p">{t("landing.step3Desc")}</p>
        </div>
      </div>
    </div>
  );
}
