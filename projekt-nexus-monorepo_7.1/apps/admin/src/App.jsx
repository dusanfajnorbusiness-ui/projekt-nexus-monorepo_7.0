/* eslint-disable no-undef */

// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (ADMIN NODE ROUTER V20.95)
// Súbor: apps/admin/src/App.jsx
// Status: 100% GROUNDED // UNIFIED HYBRID ROUTER V20
// CORE_VERSION: ADMIN-ROUTER-V20.95
// ============================================================================

import React from "react";
import { Route, Routes } from "react-router-dom";
import AdminPage from "./pages/AdminPage.jsx";

export const App = ({
  setActiveTab,
  userState,
  themeColor,
  setThemeColor,
  onThemeChange
}) => {
  return (
    <Routes>
      <Route
        index
        element={
          <AdminPage
            setActiveTab={setActiveTab}
            userState={userState}
            themeColor={themeColor}
            setThemeColor={setThemeColor}
            onThemeChange={onThemeChange}
          />
        }
      />
      <Route
        path="/*"
        element={
          <AdminPage
            setActiveTab={setActiveTab}
            userState={userState}
            themeColor={themeColor}
            setThemeColor={setThemeColor}
            onThemeChange={onThemeChange}
          />
        }
      />
    </Routes>
  );
};

export default App;