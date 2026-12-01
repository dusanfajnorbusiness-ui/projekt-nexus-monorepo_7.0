/* eslint-disable no-undef */

// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (OPERATORS NODE ROUTER V20.95)
// Súbor: apps/operators/src/App.jsx
// Status: 100% GROUNDED // UNIFIED UNIVERSAL ROUTER V20
// CORE_VERSION: OPERATORS-ROUTER-V20.95
// ============================================================================

import React from "react";
import { Route, Routes } from "react-router-dom";
import OperatorsPage from "./pages/OperatorsPage.jsx";

export const App = ({
  setActiveTab,
  userState,
  themeColor,
  setThemeColor,
  onThemeChange
}) => {
  return (
    <Routes>
      {/* 1. Hlavný index operátorov */}
      <Route
        index
        element={
          <OperatorsPage
            setActiveTab={setActiveTab}
            userState={userState}
            themeColor={themeColor}
            setThemeColor={setThemeColor}
            onThemeChange={onThemeChange}
          />
        }
      />

      {/* 2. Univerzálny chytač pre VŠETKY podstránky (matrix-sutaz, ID operátorov, filtre) */}
      <Route
        path="/*"
        element={
          <OperatorsPage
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