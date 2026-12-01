/* eslint-disable no-undef */

// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (UPLINK NODE ROUTER V20.95)
// Súbor: apps/uplink/src/App.jsx
// Status: 100% GROUNDED // UNIFIED UNIVERSAL ROUTER V20
// CORE_VERSION: UPLINK-ROUTER-V20.95
// ============================================================================

import React from "react";
import { Route, Routes } from "react-router-dom";
import UplinkModal from "./pages/UplinkModal.jsx";

export const App = ({
  setActiveTab,
  userState,
  setUserState,
  themeColor,
  setThemeColor,
  onThemeChange
}) => {
  return (
    <Routes>
      {/* 1. Hlavný vstup Uplinku / Login Modal */}
      <Route
        index
        element={
          <UplinkModal
            setActiveTab={setActiveTab}
            userState={userState}
            setUserState={setUserState}
            themeColor={themeColor}
            setThemeColor={setThemeColor}
            onThemeChange={onThemeChange}
          />
        }
      />

      {/* 2. Univerzálny chytač pre callbacky a stavy */}
      <Route
        path="/*"
        element={
          <UplinkModal
            setActiveTab={setActiveTab}
            userState={userState}
            setUserState={setUserState}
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