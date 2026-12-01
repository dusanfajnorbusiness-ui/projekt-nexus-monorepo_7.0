/* eslint-disable no-undef */

// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SHARED NODE ROUTER V20.95)
// Súbor: shared/src/App.jsx
// Status: 100% GROUNDED // UNIFIED UNIVERSAL ROUTER V20
// CORE_VERSION: SHARED-ROUTER-V20.95
// ============================================================================

import React from "react";
import { Route, Routes } from "react-router-dom";
import SharedPage from "./pages/SharedPage.jsx";

export const App = ({
  setActiveTab,
  userState,
  themeColor,
  setThemeColor,
  onThemeChange
}) => {
  return (
    <Routes>
      {/* 1. Hlavný testovací index zdieľaných modulov */}
      <Route
        index
        element={
          <SharedPage
            nodeTitle="SHARED CORE LAB"
            subId="SYS03_MASTER"
            setActiveTab={setActiveTab}
            userState={userState}
            themeColor={themeColor}
            setThemeColor={setThemeColor}
            onThemeChange={onThemeChange}
          />
        }
      />

      {/* 2. Univerzálny chytač pre testovanie ľubovoľných UI stavov */}
      <Route
        path="/*"
        element={
          <SharedPage
            nodeTitle="SHARED CORE LAB"
            subId="SYS03_STANDBY"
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