import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Alert from "../../components/Alert.jsx";
// لاحقًا: import { AuthAPI } from "../../api/endpoints";

export default function VerifyCode() {
  const { t } = useTranslation();
  const nav = useNavigate();
  const location = useLocation();

  // بنمرر الإيميل/اليوزر من صفحة التسجيل (اختياري بس مفيد)
  const emailOrUser = location.state?.emailOrUser || "";

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr("");

    try {
      // ✅ مؤقت لحد ما تربطه مع الباك اند:
      // لاحقًا: await AuthAPI.verifyCode({ code, emailOrUser })
      if (!code || code.trim().length < 4) throw new Error("bad code");

      // بعد النجاح روح للّوجين أو للداشبورد حسب اللي بدك
      nav("/auth/login", { replace: true });
    } catch (e) {
      setErr(t("auth.invalidCode"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 520, margin: "0 auto" }}>
        <div className="h2">{t("auth.verifyTitle")}</div>
        <p className="p">
          {t("auth.verifyDesc")}{" "}
          {emailOrUser ? <span className="badge">{emailOrUser}</span> : null}
        </p>

        {err && (
          <div style={{ marginTop: 12 }}>
            <Alert type="danger">{err}</Alert>
          </div>
        )}

        <form onSubmit={submit} style={{ marginTop: 14 }} className="grid">
          <div className="field">
            <div className="label">{t("auth.code")}</div>
            <input
              className="input"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="123456"
              maxLength={6}
              style={{ textAlign: "center", letterSpacing: 6, fontSize: 18 }}
            />
          </div>

          <button className="btn btn-primary" disabled={loading}>
            {loading ? "..." : t("auth.verifyBtn")}
          </button>
        </form>

        <div style={{ marginTop: 14 }} className="p">
          <Link to="/auth/login" className="badge">
            {t("auth.backToLogin")}
          </Link>
        </div>
      </div>
    </div>
  );
}