import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Alert from "../../components/Alert.jsx";
import { ProviderAPI } from "../../api/endpoints";

export default function DashboardAppointments() {
  const { t } = useTranslation();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      setLoading(true);
      setError("");

      try {
        // TODO: connect real endpoint from src/api/endpoints.js
        // const res = await ProviderAPI.YOUR_ENDPOINT();
        // if (mounted) setData(res.data);
        setData({});
      } catch (e) {
        if (mounted) setError(t("common.apiNotConnected"));
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [t]);

  return (
    <div className="card">
      <div className="h2">{t("dashboard.appointments")}</div>
      <p className="p">{t("dashboard.pages.appointmentsDesc")}</p>

      {error && (
        <div style={{ marginTop: 12 }}>
          <Alert type="danger">{error}</Alert>
        </div>
      )}

      <div style={{ marginTop: 12 }} className="p">
        {loading ? t("common.loading") : t("dashboard.connectHint")}
      </div>

      <pre style={{ marginTop: 12, whiteSpace: "pre-wrap", color: "var(--muted)" }}>
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
