import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import LaboratoryInventory from "./pages/LaboratoryInventory";
import QRStockScanner from "./pages/QRStockScanner";
import MaterialTransfers from "./pages/MaterialTransfers";
import RequestButtonsGuide from "./pages/RequestButtonsGuide";
import MaintenanceManagement from "./pages/MaintenanceManagement";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/inventory" element={<LaboratoryInventory />} />
        <Route path="/scanner" element={<QRStockScanner />} />
        <Route path="/transfers" element={<MaterialTransfers />} />
        <Route path="/requests" element={<RequestButtonsGuide />} />
        <Route path="/maintenance" element={<MaintenanceManagement />} />

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}