import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Alert from "../../components/Alert.jsx";
import { PublicAPI } from "../../api/endpoints";

/**
 * This page is wired to placeholder APIs:
 * - GET /public/providers/:slug/
 * - GET /public/providers/:slug/services/
 * - GET /public/providers/:slug/slots/?service_id=...&date=YYYY-MM-DD
 * - POST /public/appointments/
 *
 * When your backend is ready, only update src/api/endpoints.js paths.
 */
export default function BookProvider(){
  const { t } = useTranslation();
  const { providerSlug } = useParams();
  const [provider, setProvider] = useState(null);
  const [services, setServices] = useState([]);
  const [slots, setSlots] = useState([]);

  const [serviceId, setServiceId] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setError("");
    (async () => {
      try{
        const [p, s] = await Promise.all([
          PublicAPI.providerPublic(providerSlug),
          PublicAPI.services(providerSlug),
        ]);
        if (!mounted) return;
        setProvider(p.data);
        setServices(s.data || []);
      }catch(e){
        if (!mounted) return;
        setError("Failed to load provider. Check API base URL and endpoints.");
      }
    })();
    return () => { mounted = false; };
  }, [providerSlug]);

  const canFetchSlots = useMemo(() => Boolean(serviceId && date), [serviceId, date]);

  const fetchSlots = async () => {
    setLoading(true);
    setError("");
    try{
      const res = await PublicAPI.slots(providerSlug, { service_id: serviceId, date });
      setSlots(res.data || []);
    }catch(e){
      setError(t("booking.loadSlotsFailed"));
    }finally{
      setLoading(false);
    }
  };

  const createAppointment = async () => {
    setLoading(true);
    setError("");
    try{
      const payload = {
        provider_slug: providerSlug,
        service_id: Number(serviceId),
        customer_name: customerName,
        customer_phone: customerPhone,
        start_time: slot, // slot value should be ISO datetime from backend
      };
      const res = await PublicAPI.createAppointment(payload);
   alert(`Appointment created. Backend should return uuid + confirmation link.
    Response: ${JSON.stringify(res.data)}`);

    }catch(e){
      setError(t("booking.createFailed"));
    }finally{
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="h2">Book with: {provider?.business_name || providerSlug}</div>
        <p className="p">Choose a service, pick a day, then select an available slot.</p>
      </div>

      {error && <div style={{marginTop: 12}}><Alert type="danger">{error}</Alert></div>}

      <div className="grid grid2" style={{marginTop: 16}}>
        <div className="card">
          <div className="h2">{t("booking.step1")}</div>
          <div className="field">
            <div className="label">{t("booking.service")}</div>
            <select className="select" value={serviceId} onChange={(e)=>setServiceId(e.target.value)}>
              <option value="">Select...</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.service_name || s.name} — {s.duration_minutes || s.duration || 0} min
                </option>
              ))}
            </select>
          </div>

          <div className="field" style={{marginTop: 12}}>
            <div className="label">{t("booking.date")}</div>
            <input className="input" type="date" value={date} onChange={(e)=>setDate(e.target.value)} />
          </div>

          <div style={{marginTop: 12}}>
            <button className="btn btn-primary" disabled={!canFetchSlots || loading} onClick={fetchSlots}>
              {loading ? "Loading..." : "Get available slots"}
            </button>
          </div>
        </div>

        <div className="card">
          <div className="h2">2) Select slot</div>
          <p className="p">Slots should come from backend as ISO datetimes.</p>

          <div className="grid" style={{gridTemplateColumns:"repeat(2, minmax(0,1fr))", marginTop: 10}}>
            {slots.length === 0 && <div className="p">No slots yet.</div>}
            {slots.map((x, idx) => {
              const val = typeof x === "string" ? x : (x.start_time || x.value || "");
              return (
                <button
                  key={idx}
                  className={"btn " + (slot === val ? "btn-primary" : "")}
                  onClick={()=>setSlot(val)}
                >
                  {typeof x === "string" ? x : (x.label || val)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card" style={{marginTop: 16}}>
        <div className="h2">{t("booking.step3")}</div>
        <div className="grid grid2">
          <div className="field">
            <div className="label">{t("booking.name")}</div>
            <input className="input" value={customerName} onChange={(e)=>setCustomerName(e.target.value)} placeholder={t("booking.fullName")} />
          </div>
          <div className="field">
            <div className="label">{t("booking.phone")}</div>
            <input className="input" value={customerPhone} onChange={(e)=>setCustomerPhone(e.target.value)} placeholder="+962..." />
          </div>
        </div>

        <div style={{marginTop: 12}}>
          <button className="btn btn-primary" disabled={loading || !slot || !customerName || !customerPhone} onClick={createAppointment}>
            {loading ? t("booking.saving") : t("booking.bookNow")}
          </button>
        </div>
      </div>
    </div>
  );
}
