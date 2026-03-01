import React from "react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <div className="footer">
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div>{t("footer.rights")}</div>
          <div>{t("footer.tagline")}</div>
        </div>
      </div>
    </div>
  );
}
