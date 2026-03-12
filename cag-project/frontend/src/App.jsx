/**
 * ============================================================
 * CHANGE ART GALLERY — Main Application
 * ============================================================
 * 
 * IMPORTANT: Replace the contents of this file with the full
 * ChangeArtGallery.jsx artifact code from Claude.
 * 
 * The artifact is a single-file React app with all pages,
 * components, and styles built in. To use it:
 * 
 * 1. Copy the entire ChangeArtGallery.jsx artifact content
 * 2. Paste it here, replacing everything below
 * 3. The app will render with all pages working
 * 
 * For API integration, import { api } from './utils/api.js'
 * and replace the mock data calls with real API calls.
 * ============================================================
 */

import { useState, useEffect, useCallback, createContext, useContext, useRef, useMemo } from "react";

// Placeholder — replace with full artifact code
export default function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#111714",
      color: "#F8F4E9",
      fontFamily: "'DM Sans', system-ui, sans-serif",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: 24,
      padding: 40,
    }}>
      <div style={{ fontSize: 64 }}>🎨</div>
      <h1 style={{ 
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: 48,
        fontWeight: 300,
        textAlign: "center",
      }}>
        Change Art Gallery
      </h1>
      <p style={{ color: "#9AA89F", maxWidth: 500, textAlign: "center", lineHeight: 1.7 }}>
        Replace this file with the full ChangeArtGallery.jsx artifact from Claude
        to see the complete platform with all pages, dashboards, and features.
      </p>
      <div style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12,
        padding: "20px 28px",
        fontSize: 13,
        fontFamily: "'JetBrains Mono', monospace",
        color: "#74C69D",
      }}>
        cp ChangeArtGallery.jsx → frontend/src/App.jsx
      </div>
    </div>
  );
}
