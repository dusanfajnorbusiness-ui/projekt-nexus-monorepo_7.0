/* eslint-disable no-undef */

// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (MASTER BOOTSTRAPPER V20.95)
// Súbor: apps/main-web/src/main.jsx
// Status: 100% GROUNDED // MASTER SPA ENTRYPOINT
// CORE_VERSION: MAIN-WEB-BOOT-V20.95
// ============================================================================

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  console.error(
    "%c[NEXUS CRITICAL ERROR]: DOM SOCKET '#root' NEBOLA NÁJDENÁ V MAIN-WEB!",
    "color: #FF0055; font-weight: bold; background: #000; padding: 4px;"
  );
} else {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );

  console.log(
    "%c[NEXUS OS]: MASTER_CORE_BOOT_SEQUENCE_COMPLETE // 100% OPERATIONAL",
    "color: #39FF14; font-weight: bold; background: #000; padding: 4px 8px; border-radius: 4px;"
  );
}