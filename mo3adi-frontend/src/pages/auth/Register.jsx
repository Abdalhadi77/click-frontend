import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Alert from "../../components/Alert.jsx";
import { AuthAPI } from "../../api/endpoints";
import LanguageSwitcher from "../../components/LanguageSwitcher";

export default function Register() {
  const { t } = useTranslation();
  const nav = useNavigate();

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [emailErr, setEmailErr] = useState("");

  const [form, setForm] = useState({
    username: "",
    email: "",
    FirstName: "",
    LastName: "",
    password: "",
    confirmPassword: "",
    // business_name: "",
    // phone_provider: "",
    // slug: "",
  });

  const update = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr("");

    // ✅ Email validation
    if (!isValidEmail(form.email)) {
      setErr(t("auth.invalidEmail"));
      setLoading(false);
      return;
    }

    // ✅ Frontend validation
    if (!form.password || form.password.length < 6) {
      setErr(t("auth.passwordTooShort"));
      setLoading(false);
      return;
    }

    if (form.password !== form.confirmPassword) {
      setErr(t("auth.passwordsNotMatch"));
      setLoading(false);
      return;
    }

    try {
      // ✅ Send confirmation in common backend formats
      const payload = {
        username: form.username,
        email: form.email,

        // keep your naming, but also send common backend names (safe)
        FirstName: form.FirstName,
        LastName: form.LastName,
        first_name: form.FirstName,
        last_name: form.LastName,

        password: form.password,

        // common names used by backends:
        password2: form.confirmPassword, // Django / DRF style
        password_confirmation: form.confirmPassword, // Laravel style

        // business_name: form.business_name,
        // phone_provider: form.phone_provider,
        // slug: form.slug,
      };

      await AuthAPI.register(payload);

      nav("/auth/verify", { state: { emailOrUser: form.email } });
    } catch (e) {
      setErr(t("auth.registerFailed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container"
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div className="card" style={{ maxWidth: 720, width: "100%" }}>
        {/* Language Switcher */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
          <LanguageSwitcher />
        </div>

        <div className="h2">{t("auth.registerBusinessTitle")}</div>
        <p className="p">{t("auth.registerDesc")}</p>

        {err && (
          <div style={{ marginTop: 12 }}>
            <Alert type="danger">{err}</Alert>
          </div>
        )}

        <form onSubmit={submit} style={{ marginTop: 14 }} className="grid grid2">
          <div className="field">
            <div className="label">{t("auth.email")}</div>
            <input
              className="input"
              type="email"
              value={form.email}
              onChange={(e) => {
                const v = e.target.value;
                update("email", v);
                setEmailErr(v && !isValidEmail(v) ? t("auth.invalidEmail") : "");
              }}
              placeholder="example@email.com"
              required
            />
            {emailErr && (
              <div className="p" style={{ marginTop: 6 }}>
                <span style={{ color: "var(--danger)" }}>{emailErr}</span>
              </div>
            )}
          </div>

          <div className="field">
            <div className="label">{t("auth.UserName")}</div>
            <input
              className="input"
              value={form.username}
              onChange={(e) => update("username", e.target.value)}
            />
          </div>

          <div className="field">
            <div className="label">{t("auth.FirstName")}</div>
            <input
              className="input"
              value={form.FirstName}
              onChange={(e) => update("FirstName", e.target.value)}
            />
          </div>

          <div className="field">
            <div className="label">{t("auth.LastName")}</div>
            <input
              className="input"
              value={form.LastName}
              onChange={(e) => update("LastName", e.target.value)}
            />
          </div>

          <div className="field">
            <div className="label">{t("auth.password")}</div>
            <input
              className="input"
              type="password"
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              placeholder="********"
            />
          </div>

          {/* ✅ Confirm Password */}
          <div className="field">
            <div className="label">{t("auth.confirmPassword")}</div>
            <input
              className="input"
              type="password"
              value={form.confirmPassword}
              onChange={(e) => update("confirmPassword", e.target.value)}
              placeholder="********"
            />
          </div>

          {/* <div className="field">
            <div className="label">{t("auth.businessName")}</div>
            <input
              className="input"
              value={form.business_name}
              onChange={(e) => update("business_name", e.target.value)}
            />
          </div> */}

          {/* <div className="field">
            <div className="label">{t("auth.businessPhone")}</div>
            <input
              className="input"
              value={form.phone_provider}
              onChange={(e) => update("phone_provider", e.target.value)}
              placeholder="+962..."
            />
          </div> */}

          {/* <div className="field" style={{ gridColumn: "1 / -1" }}>
            <div className="label">{t("auth.slugPublic")}</div>
            <input
              className="input"
              value={form.slug}
              onChange={(e) => update("slug", e.target.value)}
              placeholder="my-barber-shop"
            />
          </div> */}

          <button className="btn btn-primary" style={{ gridColumn: "1 / -1" }} disabled={loading}>
            {loading ? "..." : t("auth.createBusinessBtn")}
          </button>
        </form>

        <div style={{ marginTop: 14 }} className="p">
          {t("auth.alreadyHave")}{" "}
          <Link to="/auth/login" className="badge">
            {t("auth.login")}
          </Link>
        </div>
      </div>
    </div>
  );
}