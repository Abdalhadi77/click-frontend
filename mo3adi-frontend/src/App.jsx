import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout.jsx";
import DashboardLayout from "./layouts/DashboardLayout.jsx";

import Landing from "./pages/public/Landing.jsx";
import BookProvider from "./pages/public/BookProvider.jsx";
import BookingConfirm from "./pages/public/BookingConfirm.jsx";

import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import VerifyCode from "./pages/auth/VerifyCode.jsx";

import DashboardHome from "./pages/dashboard/DashboardHome.jsx";
import DashboardServices from "./pages/dashboard/DashboardServices.jsx";
import DashboardAvailability from "./pages/dashboard/DashboardAvailability.jsx";
import DashboardClosures from "./pages/dashboard/DashboardClosures.jsx";
import DashboardAppointments from "./pages/dashboard/DashboardAppointments.jsx";
import DashboardSubscription from "./pages/dashboard/DashboardSubscription.jsx";
import DashboardBlocklist from "./pages/dashboard/DashboardBlocklist.jsx";
import DashboardSettings from "./pages/dashboard/DashboardSettings.jsx";

export default function App(){
  return (
    <Routes>
      {/* Public */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/book/:providerSlug" element={<BookProvider />} />
        <Route path="/book/:providerSlug/confirm/:uuid" element={<BookingConfirm />} />
      </Route>

      {/* Auth */}
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/register" element={<Register />} />
      <Route path="/auth/verify" element={<VerifyCode />} />

      {/* Provider Dashboard */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="services" element={<DashboardServices />} />
        <Route path="availability" element={<DashboardAvailability />} />
        <Route path="closures" element={<DashboardClosures />} />
        <Route path="appointments" element={<DashboardAppointments />} />
        <Route path="subscription" element={<DashboardSubscription />} />
        <Route path="blocklist" element={<DashboardBlocklist />} />
        <Route path="settings" element={<DashboardSettings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
