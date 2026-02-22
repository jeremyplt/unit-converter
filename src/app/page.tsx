"use client";

import { useState } from "react";

type Category = "length" | "weight" | "temperature" | "time" | "data" | "speed";

const UNITS: Record<Category, { name: string; toBase: (v: number) => number; fromBase: (v: number) => number }[]> = {
  length: [
    { name: "Meters", toBase: (v) => v, fromBase: (v) => v },
    { name: "Kilometers", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
    { name: "Miles", toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 },
    { name: "Feet", toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
    { name: "Inches", toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 },
    { name: "Centimeters", toBase: (v) => v * 0.01, fromBase: (v) => v / 0.01 },
    { name: "Millimeters", toBase: (v) => v * 0.001, fromBase: (v) => v / 0.001 },
    { name: "Yards", toBase: (v) => v * 0.9144, fromBase: (v) => v / 0.9144 },
  ],
  weight: [
    { name: "Kilograms", toBase: (v) => v, fromBase: (v) => v },
    { name: "Grams", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
    { name: "Pounds", toBase: (v) => v * 0.453592, fromBase: (v) => v / 0.453592 },
    { name: "Ounces", toBase: (v) => v * 0.0283495, fromBase: (v) => v / 0.0283495 },
    { name: "Tons", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
    { name: "Milligrams", toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
  ],
  temperature: [
    { name: "Celsius", toBase: (v) => v, fromBase: (v) => v },
    { name: "Fahrenheit", toBase: (v) => (v - 32) * 5 / 9, fromBase: (v) => v * 9 / 5 + 32 },
    { name: "Kelvin", toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
  ],
  time: [
    { name: "Seconds", toBase: (v) => v, fromBase: (v) => v },
    { name: "Minutes", toBase: (v) => v * 60, fromBase: (v) => v / 60 },
    { name: "Hours", toBase: (v) => v * 3600, fromBase: (v) => v / 3600 },
    { name: "Days", toBase: (v) => v * 86400, fromBase: (v) => v / 86400 },
    { name: "Weeks", toBase: (v) => v * 604800, fromBase: (v) => v / 604800 },
    { name: "Milliseconds", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  ],
  data: [
    { name: "Bytes", toBase: (v) => v, fromBase: (v) => v },
    { name: "KB", toBase: (v) => v * 1024, fromBase: (v) => v / 1024 },
    { name: "MB", toBase: (v) => v * 1048576, fromBase: (v) => v / 1048576 },
    { name: "GB", toBase: (v) => v * 1073741824, fromBase: (v) => v / 1073741824 },
    { name: "TB", toBase: (v) => v * 1099511627776, fromBase: (v) => v / 1099511627776 },
    { name: "Bits", toBase: (v) => v / 8, fromBase: (v) => v * 8 },
  ],
  speed: [
    { name: "m/s", toBase: (v) => v, fromBase: (v) => v },
    { name: "km/h", toBase: (v) => v / 3.6, fromBase: (v) => v * 3.6 },
    { name: "mph", toBase: (v) => v * 0.44704, fromBase: (v) => v / 0.44704 },
    { name: "knots", toBase: (v) => v * 0.514444, fromBase: (v) => v / 0.514444 },
  ],
};

const ICONS: Record<Category, string> = {
  length: "📏", weight: "⚖️", temperature: "🌡️", time: "⏱️", data: "💾", speed: "🏎️",
};

export default function Home() {
  const [category, setCategory] = useState<Category>("length");
  const [fromIdx, setFromIdx] = useState(0);
  const [toIdx, setToIdx] = useState(1);
  const [value, setValue] = useState("1");

  const units = UNITS[category];
  const numValue = parseFloat(value) || 0;
  const baseValue = units[fromIdx].toBase(numValue);
  const result = units[toIdx].fromBase(baseValue);

  const swap = () => { setFromIdx(toIdx); setToIdx(fromIdx); };

  // All conversions
  const allResults = units.map((u) => ({
    name: u.name,
    value: u.fromBase(baseValue),
  }));

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-lg w-full space-y-6">
        <h1 className="text-3xl font-bold text-center">Unit Converter</h1>

        {/* Category tabs */}
        <div className="flex gap-1 flex-wrap justify-center">
          {(Object.keys(UNITS) as Category[]).map((cat) => (
            <button key={cat} onClick={() => { setCategory(cat); setFromIdx(0); setToIdx(1); }}
              className={`px-3 py-1.5 rounded-lg text-sm capitalize ${category === cat ? "bg-blue-600 text-white" : "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"}`}>
              {ICONS[cat]} {cat}
            </button>
          ))}
        </div>

        {/* Converter */}
        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 space-y-4">
          <div className="space-y-2">
            <select value={fromIdx} onChange={(e) => setFromIdx(parseInt(e.target.value))}
              className="w-full rounded border px-3 py-2 dark:bg-gray-800 text-sm">
              {units.map((u, i) => <option key={i} value={i}>{u.name}</option>)}
            </select>
            <input type="number" value={value} onChange={(e) => setValue(e.target.value)}
              className="w-full rounded border px-3 py-3 text-2xl font-mono dark:bg-gray-800" />
          </div>

          <button onClick={swap} className="mx-auto block text-2xl hover:scale-110 transition-transform">⇅</button>

          <div className="space-y-2">
            <select value={toIdx} onChange={(e) => setToIdx(parseInt(e.target.value))}
              className="w-full rounded border px-3 py-2 dark:bg-gray-800 text-sm">
              {units.map((u, i) => <option key={i} value={i}>{u.name}</option>)}
            </select>
            <div className="w-full rounded border px-3 py-3 text-2xl font-mono bg-gray-50 dark:bg-gray-800/50">
              {result.toLocaleString(undefined, { maximumFractionDigits: 6 })}
            </div>
          </div>
        </div>

        {/* All conversions */}
        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
          <h3 className="text-sm font-semibold mb-2">All Conversions</h3>
          <div className="space-y-1">
            {allResults.map((r) => (
              <div key={r.name} className="flex justify-between text-sm">
                <span className="text-gray-500">{r.name}</span>
                <span className="font-mono">{r.value.toLocaleString(undefined, { maximumFractionDigits: 6 })}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
