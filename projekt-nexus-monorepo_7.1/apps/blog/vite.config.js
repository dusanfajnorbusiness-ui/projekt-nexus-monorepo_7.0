/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (V20 SUBDOMAINS NETWORK CONFIG)
// Súbor: apps/blog/vite.config.js
// Status: 100% GROUNDED // UNIFIKOVANÝ PORT MATRIX [51800 - 51815]
// ============================================================================
// 📡 REGISTER PORTOV SUBDOMÉN OS GENESIS:
// uplink (5170) 
// Base Modul: main-web (5171), 
// agency (5172),
// blog (5173), apps/blog/vite.config.js
// operators (5174), 
// shop (5175), 
// settings (5176), 
// admin (5177),
// subdomeny (51800 - 51815)
// ============================================================================
// Súbor: shared/vite.config.js
// ============================================================================
// shared (51900)
// ============================================================================

import { defineConfig, mergeConfig } from "vite";
import createViteConfig from "../../vite.config.base.js";

const baseConfig = createViteConfig(__dirname, 5173);

export default defineConfig(
  mergeConfig(baseConfig, {
    base: "/blog/",
    build: {
      outDir: "dist",
      emptyOutDir: true
    }
  })
);