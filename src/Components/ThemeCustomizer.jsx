import React, { useEffect, useState } from "react";
import { Check, Palette, RotateCcw, Sparkles, X } from "lucide-react";

const ACCENT_PRESETS = [
  {
    id: "amber",
    name: "Amber Gold",
    swatch: "#f59e0b",
    vars: {
      "--color-amber-300": "oklch(87.9% 0.169 91.605)",
      "--color-amber-400": "oklch(82.8% 0.189 84.429)",
      "--color-amber-500": "oklch(76.9% 0.188 70.08)",
      "--color-amber-600": "oklch(66.6% 0.179 58.318)",
      "--color-amber-950": "oklch(27.9% 0.077 45.635)",
      "--color-orange-500": "oklch(70.5% 0.213 47.604)",
      "--color-orange-600": "oklch(64.6% 0.222 41.116)",
    },
  },
  {
    id: "royal",
    name: "Royal Blue",
    swatch: "#3b82f6",
    vars: {
      "--color-amber-300": "#93c5fd",
      "--color-amber-400": "#60a5fa",
      "--color-amber-500": "#3b82f6",
      "--color-amber-600": "#2563eb",
      "--color-amber-950": "#172554",
      "--color-orange-500": "#6366f1",
      "--color-orange-600": "#4f46e5",
    },
  },
  {
    id: "emerald",
    name: "Emerald",
    swatch: "#10b981",
    vars: {
      "--color-amber-300": "#6ee7b7",
      "--color-amber-400": "#34d399",
      "--color-amber-500": "#10b981",
      "--color-amber-600": "#059669",
      "--color-amber-950": "#022c22",
      "--color-orange-500": "#14b8a6",
      "--color-orange-600": "#0d9488",
    },
  },
  {
    id: "violet",
    name: "Violet",
    swatch: "#8b5cf6",
    vars: {
      "--color-amber-300": "#c4b5fd",
      "--color-amber-400": "#a78bfa",
      "--color-amber-500": "#8b5cf6",
      "--color-amber-600": "#7c3aed",
      "--color-amber-950": "#2e1065",
      "--color-orange-500": "#a855f7",
      "--color-orange-600": "#9333ea",
    },
  },
  {
    id: "rose",
    name: "Crimson Rose",
    swatch: "#f43f5e",
    vars: {
      "--color-amber-300": "#fda4af",
      "--color-amber-400": "#fb7185",
      "--color-amber-500": "#f43f5e",
      "--color-amber-600": "#e11d48",
      "--color-amber-950": "#4c0519",
      "--color-orange-500": "#ec4899",
      "--color-orange-600": "#db2777",
    },
  },
  {
    id: "cyan",
    name: "Cyber Cyan",
    swatch: "#06b6d4",
    vars: {
      "--color-amber-300": "#67e8f9",
      "--color-amber-400": "#22d3ee",
      "--color-amber-500": "#06b6d4",
      "--color-amber-600": "#0891b2",
      "--color-amber-950": "#083344",
      "--color-orange-500": "#0ea5e9",
      "--color-orange-600": "#0284c7",
    },
  },
];

const SURFACE_PRESETS = [
  {
    id: "obsidian",
    name: "Obsidian Black",
    swatch: "#000000",
    vars: {
      "--color-black": "#000000",
      "--color-gray-900": "oklch(21% 0.034 264.665)",
      "--color-gray-800": "oklch(27.8% 0.033 256.848)",
    },
  },
  {
    id: "midnight",
    name: "Midnight Navy",
    swatch: "#081229",
    vars: {
      "--color-black": "#060e20",
      "--color-gray-900": "#0f1c38",
      "--color-gray-800": "#1a2b4f",
    },
  },
  {
    id: "charcoal",
    name: "Charcoal Slate",
    swatch: "#111115",
    vars: {
      "--color-black": "#0c0c0f",
      "--color-gray-900": "#18181d",
      "--color-gray-800": "#272730",
    },
  },
];

const STORAGE_KEY = "ar_portfolio_theme";

function applyTheme(accentId, surfaceId) {
  const accent = ACCENT_PRESETS.find((item) => item.id === accentId) || ACCENT_PRESETS[0];
  const surface = SURFACE_PRESETS.find((item) => item.id === surfaceId) || SURFACE_PRESETS[0];
  const root = document.documentElement;

  Object.entries(accent.vars).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
  Object.entries(surface.vars).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
}

export default function ThemeCustomizer() {
  const [open, setOpen] = useState(false);
  const [accentId, setAccentId] = useState("amber");
  const [surfaceId, setSurfaceId] = useState("obsidian");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const nextAccent = parsed.accentId || "amber";
        const nextSurface = parsed.surfaceId || "obsidian";
        setAccentId(nextAccent);
        setSurfaceId(nextSurface);
        applyTheme(nextAccent, nextSurface);
      }
    } catch {
      applyTheme("amber", "obsidian");
    }
  }, []);

  const updateTheme = (nextAccent, nextSurface) => {
    setAccentId(nextAccent);
    setSurfaceId(nextSurface);
    applyTheme(nextAccent, nextSurface);
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ accentId: nextAccent, surfaceId: nextSurface })
      );
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const handleReset = () => {
    updateTheme("amber", "obsidian");
  };

  return (
    <div className="fixed left-4 bottom-6 z-50">
      {open && (
        <div className="mb-3 w-72 sm:w-80 rounded-2xl bg-gray-900/95 backdrop-blur-xl border border-gray-700 shadow-2xl p-5 text-white">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-800">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <h3 className="font-bold text-sm tracking-wide">Customize Theme</h3>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800 transition-colors"
              aria-label="Close theme customizer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Accent Color */}
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2.5">
              Accent Color
            </p>
            <div className="grid grid-cols-3 gap-2">
              {ACCENT_PRESETS.map((preset) => {
                const active = accentId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => updateTheme(preset.id, surfaceId)}
                    className={`flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-medium border transition-all ${
                      active
                        ? "border-amber-500 bg-amber-500/15 text-white"
                        : "border-gray-800 bg-gray-800/60 text-gray-300 hover:border-gray-600"
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: preset.swatch }}
                    >
                      {active && <Check className="w-2.5 h-2.5 text-black stroke-[3]" />}
                    </span>
                    <span className="truncate">{preset.name.split(" ")[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Background Surface */}
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2.5">
              Background Surface
            </p>
            <div className="space-y-2">
              {SURFACE_PRESETS.map((surface) => {
                const active = surfaceId === surface.id;
                return (
                  <button
                    key={surface.id}
                    type="button"
                    onClick={() => updateTheme(accentId, surface.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                      active
                        ? "border-amber-500 bg-amber-500/15 text-white"
                        : "border-gray-800 bg-gray-800/60 text-gray-300 hover:border-gray-600"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="w-4 h-4 rounded-full border border-gray-600"
                        style={{ backgroundColor: surface.swatch }}
                      />
                      <span>{surface.name}</span>
                    </span>
                    {active && <Check className="w-3.5 h-3.5 text-amber-500" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reset */}
          <button
            type="button"
            onClick={handleReset}
            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Default</span>
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Customize Theme"
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gray-900/95 hover:bg-gray-800 text-white border border-amber-500/50 shadow-lg shadow-amber-500/15 backdrop-blur-md text-xs sm:text-sm font-semibold transition-all hover:scale-105"
      >
        <Palette className="w-4 h-4 text-amber-500" />
        <span>Customize Theme</span>
      </button>
    </div>
  );
}
