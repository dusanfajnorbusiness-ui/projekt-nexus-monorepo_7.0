/* eslint-disable no-undef */

// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (BLOG NODE ROUTER V20.95)
// Súbor: apps/blog/src/App.jsx
// Status: 100% GROUNDED // UNIFIED HYBRID ROUTER V20
// CORE_VERSION: BLOG-ROUTER-V20.95
// ============================================================================

import React from "react";
import { Route, Routes } from "react-router-dom";
import BlogPage from "./pages/BlogPage.jsx";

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
          <BlogPage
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
          <BlogPage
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