"use client";

import React, { useState } from "react";
import { X, Settings } from "lucide-react";

// ChatSettingsSlide component in plain JavaScript (no TypeScript/TSX typings)
export default function ChatSettingsSlide() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* Logo button */}
      <button
        aria-label="Open chat settings"
        onClick={() => setOpen(true)}
        className="flex items-center justify-center w-10 h-10 rounded-md
                   bg-gradient-to-br from-indigo-600 to-purple-500
                   shadow-lg hover:scale-105 transition-transform duration-200
                   focus:outline-none focus:ring-2 focus:ring-purple-300"
      >
        <Settings size={18} className="text-white" />
      </button>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Slide-over panel */}
      <aside
        className={`fixed right-0 top-0 h-full w-80 sm:w-96 z-50 transform transition-transform duration-300 shadow-2xl
                    bg-gradient-to-b from-white/5 to-white/3 border-l border-white/10 backdrop-blur-md
                    ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between p-4 border-b border-white/6">
          <h3 className="text-lg font-semibold text-white">Settings</h3>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close settings"
            className="p-2 rounded-md hover:bg-white/5 transition-colors"
          >
            <X size={18} className="text-white/90" />
          </button>
        </div>

        <div className="p-4 space-y-4 overflow-y-auto h-[calc(100%-64px)]">
          <div>
            <h4 className="text-sm font-medium text-gray-200 mb-2">Appearance</h4>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-3">
                <input type="radio" name="theme" defaultChecked />
                <span className="text-sm text-gray-300">Dark (recommended)</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="radio" name="theme" />
                <span className="text-sm text-gray-300">Light</span>
              </label>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-200 mb-2">Behavior</h4>
            <div className="flex flex-col gap-2">
              <label className="flex items-center justify-between gap-3">
                <span className="text-sm text-gray-300">Show avatars</span>
                <input type="checkbox" defaultChecked />
              </label>

              <label className="flex items-center justify-between gap-3">
                <span className="text-sm text-gray-300">Play sound on new message</span>
                <input type="checkbox" />
              </label>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-200 mb-2">Advanced</h4>
            <div className="text-sm text-gray-400">
              <p className="mb-2">Shortcuts, privacy, and developer options go here.</p>
              <button className="px-3 py-2 rounded-md bg-white/5 hover:bg-white/6 transition-colors text-sm">
                Open advanced settings
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-white/6">
            <button
              onClick={() => setOpen(false)}
              className="w-full px-4 py-2 rounded-md bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-medium shadow"
            >
              Save
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}