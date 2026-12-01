/* eslint-disable no-undef */

// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SHOP NODE ROUTER V20.95)
// Súbor: apps/shop/src/App.jsx
// Status: 100% GROUNDED // UNIFIED UNIVERSAL ROUTER V20
// CORE_VERSION: SHOP-ROUTER-V20.95
// ============================================================================

import React from "react";
import { Route, Routes } from "react-router-dom";
import ShopPage from "./pages/ShopPage.jsx";

export const App = ({
  setActiveTab,
  userState,
  themeColor,
  setThemeColor,
  onThemeChange
}) => {
  return (
    <Routes>
      {/* 1. Hlavný katalóg obchodu */}
      <Route
        index
        element={
          <ShopPage
            setActiveTab={setActiveTab}
            userState={userState}
            themeColor={themeColor}
            setThemeColor={setThemeColor}
            onThemeChange={onThemeChange}
          />
        }
      />

      {/* 2. Univerzálny chytač pre všetky podstránky, kategórie a detaily produktov */}
      <Route
        path="/*"
        element={
          <ShopPage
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