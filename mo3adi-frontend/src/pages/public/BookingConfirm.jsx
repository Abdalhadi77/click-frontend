import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Alert from "../../components/Alert.jsx";
import { PublicAPI } from "../../api/endpoints";

export default function BookingConfirm(){
  const { t } = useTranslation();
  const { uuid, providerSlug } = useParams();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const confirm = async () => {
    setLoading(true); setMsg("");
    try{
      await PublicAPI.confirmAppointment(uuid, { provider_slug: providerSlug });
      setMsg(t("booking.confirmedMsg"));
    }catch(e){
      setMsg(t("booking.confirmFailed"));
    }finally{ setLoading(false); }
  };

  const cancel = async () => {
    setLoading(true); setMsg("");
    try{
      await PublicAPI.cancelAppointment(uuid, { provider_slug: providerSlug });
      setMsg(t("booking.canceledMsg"));
    }catch(e){
      setMsg(t("booking.cancelFailed"));
    }finally{ setLoading(false); }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="h2">{t("booking.actionsTitle")}</div>
        <p className="p">{t("booking.uuid")}: <span className="badge">{uuid}</span></p>
        {msg && <div style={{marginTop: 12}}><Alert>{msg}</Alert></div>}
        <div style={{display:"flex", gap: 10, marginTop: 14, flexWrap:"wrap"}}>
          <button className="btn btn-primary" onClick={confirm} disabled={loading}>{loading ? "..." : t("booking.confirm")}</button>
          <button className="btn btn-danger" onClick={cancel} disabled={loading}>{loading ? "..." : t("booking.cancel")}</button>
        </div>
      </div>
    </div>
  );
}
