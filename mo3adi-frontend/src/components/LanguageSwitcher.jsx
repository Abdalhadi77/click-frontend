import React from "react";
import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const setLang = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("lang", lng);
  };

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <button type="button" className="btn" onClick={() => setLang("en")}>
        {t("common.lang_en")}
      </button>
      <button type="button" className="btn" onClick={() => setLang("ar")}>
        {t("common.lang_ar")}
      </button>
    </div>
  );
}
