/* eslint-disable no-undef */

// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SETTINGS NODE ROUTER V20.95)
// Súbor: apps/settings/src/App.jsx
// Status: 100% GROUNDED // UNIFIED UNIVERSAL ROUTER V20
// CORE_VERSION: SETTINGS-ROUTER-V20.95
// ============================================================================

import React from "react";
import { Route, Routes } from "react-router-dom";
import SettingsPage from "./pages/SettingsPage.jsx";

export const App = ({
  setActiveTab,
  userState,
  themeColor,
  setThemeColor,
  onThemeChange
}) => {
  return (
    <Routes>
      {/* 1. Hlavný index nastavení */}
      <Route
        index
        element={
          <SettingsPage
            setActiveTab={setActiveTab}
            userState={userState}
            themeColor={themeColor}
            setThemeColor={setThemeColor}
            onThemeChange={onThemeChange}
          />
        }
      />

      {/* 2. Univerzálny chytač pre všetky podstránky nastavení */}
      <Route
        path="/*"
        element={
          <SettingsPage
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