/* eslint-disable no-undef */

// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SUBDOMAIN ROUTING APP V20.95)
// Súbor: apps/blog/src/App.jsx
// Status: 100% GROUNDED // ROUTING MATRIX FOR SUBDOMAIN
// CORE_VERSION: APP-ROUTER-V20.95
// ============================================================================

import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import BlogPage from "@blog/pages/BlogPage.jsx";
import SharedPage from "@shared/pages/SharedPage.jsx";

// Automatická detekcia basename: ak bežíme na subdoméne (napr. blog.projekt-nexus.sk) je "", 
// ak bežíme v podadresári (www.projekt-nexus.sk/blog) je "/blog"
const isSubpath = typeof window !== "undefined" && window.location.pathname.startsWith("/blog");
const routerBasename = isSubpath ? "/blog" : "";

export const App = () => (
  <BrowserRouter basename={routerBasename}>
    <Routes>
      <Route path="/" element={<BlogPage />} />
      <Route path="*" element={<SharedPage nodeTitle="BLOG NODE" subId="404 STANDBY" />} />
    </Routes>
  </BrowserRouter>
);

export default App;