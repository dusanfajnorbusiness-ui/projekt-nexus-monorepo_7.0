/* eslint-disable no-undef */

// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SUBDOMAIN ROUTING APP V20.95)
// Súbor: apps/blog/src/App.jsx
// Status: 100% GROUNDED // ROUTING MATRIX FOR SUBDOMAIN
// CORE_VERSION: APP-ROUTER-V20.95
// ============================================================================

import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import BlogPage from "@blog/pages/BlogPage.jsx";
import SharedPage from "@shared/pages/SharedPage.jsx";

const isSubpath = typeof window !== "undefined" && window.location.pathname.startsWith("/blog");
const routerBasename = isSubpath ? "/blog" : "";

export const App = () => (
  <HelmetProvider>
    <BrowserRouter basename={routerBasename}>
      <Routes>
        <Route path="/" element={<BlogPage />} />
        <Route path="*" element={<SharedPage nodeTitle="BLOG NODE" subId="404 STANDBY" />} />
      </Routes>
    </BrowserRouter>
  </HelmetProvider>
);

export default App;