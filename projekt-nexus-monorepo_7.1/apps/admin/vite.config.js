/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (V20 SUBDOMAINS NETWORK CONFIG)
// Súbor: apps/admin/vite.config.js
// Status: 100% GROUNDED // UNIFIKOVANÝ PORT MATRIX [51800 - 51815]
// ============================================================================
// 📡 REGISTER PORTOV SUBDOMÉN OS GENESIS:
// uplink (5170) 
// Base Modul: main-web (5171), 
// agency (5172), 
// blog (5173), 
// operators (5174), 
// shop (5175), 
// settings (5176), 
// admin (5177), apps/admin/vite.config.js
// subdomeny (51800 - 51815)
// ============================================================================
// Súbor: shared/vite.config.js
// ============================================================================
// shared (51900)
// ============================================================================

import { defineConfig, mergeConfig } from "vite";
import createViteConfig from "../../vite.config.base.js";

const baseConfig = createViteConfig(__dirname, 5177);

export default defineConfig(
  mergeConfig(baseConfig, {
    base: "/admin/",
    build: {
      outDir: "dist",
      emptyOutDir: true
    }
  })
);
