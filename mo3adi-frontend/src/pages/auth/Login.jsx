import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Alert from "../../components/Alert.jsx";
import { AuthAPI } from "../../api/endpoints";
import { setTokens } from "../../utils/authStorage";
import LanguageSwitcher from "../../components/LanguageSwitcher";

export default function Login() {
  const { t } = useTranslation();
  const nav = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr("");

    try {
      const res = await AuthAPI.login({ username, password });
      // expected backend response: { access, refresh }
      setTokens(res.data || {});
      nav("/dashboard", { replace: true });
    } catch (ex) {
      setErr(t("auth.loginFailed"));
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
      alignItems: "center"
  }}
  >
    <div className="card" style={{ maxWidth: 520, width: "100%" }}>
      {/* Language Switcher */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
        <LanguageSwitcher />
      </div>

      <div className="h2" style={{ textAlign: "center" }}>
         {t("auth.providerLoginTitle")}
      </div>     
     <p className="p" style={{ textAlign: "center" }}>
        {t("auth.loginDesc")}
    </p>
      {err && (
        <div style={{ marginTop: 12 }}>
          <Alert type="danger">{err}</Alert>
        </div>
      )}

      <form onSubmit={submit} style={{ marginTop: 14 }} className="grid">
        <div className="field">
          <div className="label">{t("auth.usernameEmail")}</div>
          <input
            className="input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="field">
          <div className="label">{t("auth.password")}</div>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="btn btn-primary" disabled={loading}>
          {loading ? "..." : t("auth.login")}
        </button>
      </form>

      <div style={{ marginTop: 14 }} className="p">
        {t("auth.noBusinessYet")}{" "}
        <Link to="/auth/register" className="badge">
          {t("auth.createOne")}
        </Link>
      </div>
    </div>
  </div>
);
}
