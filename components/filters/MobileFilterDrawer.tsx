"use client";

import { useState } from "react";
import { Filter, X, RotateCcw, Search, LayoutGrid, Monitor, Smartphone, Hash } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FilterState, GridLayout } from "@/lib/types/car";

interface MobileFilterDrawerProps {
  filters: FilterState;
  onFilterChange: (newFilters: Partial<FilterState>) => void;
  onReset: () => void;
  activeCount: number;
  totalCount: number;
  brands: string[];
  manufacturers: string[];
  scales: string[];
  gridLayout: GridLayout;
  onGridLayoutChange: (newLayout: Partial<GridLayout>) => void;
}

const MOBILE_GRID_COLS: Record<1 | 2 | 3 | 4, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

export default function MobileFilterDrawer({
  filters,
  onFilterChange,
  onReset,
  activeCount,
  totalCount,
  brands,
  manufacturers,
  scales,
  gridLayout,
  onGridLayoutChange,
}: MobileFilterDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const isFiltered =
    filters.search !== "" ||
    filters.brand !== "all" ||
    filters.manufacturer !== "all" ||
    filters.scale !== "all";

  return (
    <div className="lg:hidden mb-6">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="glass-rail w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium text-white/90 cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-rose-400" />
          <span>Filters &amp; Search</span>
          {isFiltered && (
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          )}
        </div>
        <span className="text-xs font-mono text-zinc-200 bg-white/[0.08] px-2 py-0.5 rounded-md tabular-nums">
          {activeCount} / {totalCount}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div
              aria-hidden="true"
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80"
            />
            <motion.div
              role="dialog"
              aria-label="Filter Vault"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="glass-flyout relative z-10 w-full max-w-xs h-full p-6 flex flex-col justify-between overflow-y-auto rounded-l-3xl"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-rose-400" />
                    <h3 className="text-base font-bold text-white/90 uppercase font-mono">
                      Filter Vault
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close filters"
                    className="glass-item p-1.5 rounded-lg text-zinc-300 hover:text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div aria-hidden="true" className="h-px bg-white/10 -mt-2" />

                {/* Search */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-300 uppercase font-mono">
                    Search Model
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-zinc-300 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={filters.search}
                      onChange={(e) => onFilterChange({ search: e.target.value })}
                      placeholder="Search Porsche, R34..."
                      className="glass-item w-full rounded-xl pl-9 pr-3 py-2.5 text-xs text-white/90 placeholder-zinc-300 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Brand — dynamic */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-300 uppercase font-mono">
                    Brand
                  </label>
                  <select
                    value={filters.brand}
                    onChange={(e) => onFilterChange({ brand: e.target.value })}
                    className="glass-item w-full rounded-xl px-3 py-2.5 text-xs text-white/90 focus:outline-none cursor-pointer"
                  >
                    <option value="all" className="bg-zinc-900 text-zinc-100">
                      All Brands ({totalCount})
                    </option>
                    {brands.map((b) => (
                      <option key={b} value={b} className="bg-zinc-900 text-zinc-100">
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Scale — dynamic pill buttons */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-300 uppercase font-mono">
                    Scale
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onFilterChange({ scale: "all" })}
                      data-active={filters.scale === "all" ? "true" : undefined}
                      className="glass-item px-3 py-1.5 rounded-xl text-xs font-mono font-medium text-white/90 cursor-pointer"
                    >
                      All
                    </button>
                    {scales.map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => onFilterChange({ scale: s })}
                        data-active={filters.scale === s ? "true" : undefined}
                        className="glass-item px-3 py-1.5 rounded-xl text-xs font-mono font-medium text-white/90 cursor-pointer"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Manufacturer — dynamic */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-300 uppercase font-mono">
                    Manufacturer
                  </label>
                  <select
                    value={filters.manufacturer}
                    onChange={(e) => onFilterChange({ manufacturer: e.target.value })}
                    className="glass-item w-full rounded-xl px-3 py-2.5 text-xs text-white/90 focus:outline-none cursor-pointer"
                  >
                    <option value="all" className="bg-zinc-900 text-zinc-100">
                      All Manufacturers
                    </option>
                    {manufacturers.map((m) => (
                      <option key={m} value={m} className="bg-zinc-900 text-zinc-100">
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div aria-hidden="true" className="h-px bg-white/10" />

                {/* ── View Options (Grid & Pagination) ── */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <LayoutGrid className="w-4 h-4 text-rose-400" />
                    <h2 className="text-sm font-bold text-white/90 uppercase tracking-wider font-mono">
                      View Options
                    </h2>
                  </div>

                  {/* Desktop Grid */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                      <Monitor className="w-3.5 h-3.5" />
                      <span className="font-semibold uppercase tracking-wider">Desktop Layout</span>
                    </div>
                    <div className="flex gap-2">
                      {([3, 4] as const).map((cols) => {
                        const isSelected = gridLayout.desktop === cols;
                        return (
                          <button
                            type="button"
                            key={cols}
                            onClick={() => onGridLayoutChange({ desktop: cols })}
                            data-active={isSelected ? "true" : undefined}
                            className="glass-item flex-1 flex flex-col items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono font-semibold text-white/90 cursor-pointer"
                          >
                            <div className={`grid gap-0.5 ${cols === 3 ? "grid-cols-3" : "grid-cols-4"}`}>
                              {Array.from({ length: cols * 2 }).map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-2.5 h-1.5 rounded-sm ${
                                    isSelected ? "bg-white/90" : "bg-white/30"
                                  }`}
                                />
                              ))}
                            </div>
                            <span>{cols}×{cols}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Mobile Grid */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                      <Smartphone className="w-3.5 h-3.5" />
                      <span className="font-semibold uppercase tracking-wider">Mobile Layout</span>
                    </div>
                    <div className="flex gap-2">
                      {([1, 2, 3, 4] as const).map((cols) => {
                        const isSelected = gridLayout.mobile === cols;
                        return (
                          <button
                            type="button"
                            key={cols}
                            onClick={() => onGridLayoutChange({ mobile: cols })}
                            data-active={isSelected ? "true" : undefined}
                            className="glass-item flex-1 flex flex-col items-center gap-2 px-2 py-2 rounded-xl text-xs font-mono font-semibold text-white/90 cursor-pointer"
                          >
                            <div className={`grid gap-0.5 ${MOBILE_GRID_COLS[cols]}`}>
                              {Array.from({ length: cols * 2 }).map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-2 h-1.5 rounded-sm ${
                                    isSelected ? "bg-white/90" : "bg-white/30"
                                  }`}
                                />
                              ))}
                            </div>
                            <span>{cols}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Items Per Page */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                      <Hash className="w-3.5 h-3.5" />
                      <span className="font-semibold uppercase tracking-wider">Per Page</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {([9, 12, 16, 20, 24] as const).map((count) => (
                        <button
                          type="button"
                          key={count}
                          onClick={() => onGridLayoutChange({ perPage: count })}
                          data-active={gridLayout.perPage === count ? "true" : undefined}
                          className="glass-item px-3 py-1.5 rounded-xl text-xs font-mono font-bold text-white/90 cursor-pointer"
                        >
                          {count}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 space-y-3">
                <div aria-hidden="true" className="h-px bg-white/10 mb-3" />
                {isFiltered && (
                  <button
                    type="button"
                    onClick={onReset}
                    className="glass-item w-full py-2.5 rounded-xl text-rose-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Filters
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  data-active="true"
                  className="glass-item w-full py-3 rounded-xl text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  View {activeCount} Replicas
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
