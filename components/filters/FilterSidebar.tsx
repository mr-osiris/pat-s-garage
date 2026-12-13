"use client";

import { useState, useEffect, useRef } from "react";
import {
  Search,
  RotateCcw,
  Car,
  Scale,
  Factory,
  LayoutGrid,
  Monitor,
  Smartphone,
  Hash,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FilterState, GridLayout } from "@/lib/types/car";

interface FilterSidebarProps {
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

type FlyoutId = "search" | "brand" | "scale" | "manufacturer" | "view";

interface RailItem {
  id: FlyoutId;
  label: string;
  icon: typeof Search;
  isActiveFilter: boolean;
}

const MOBILE_GRID_COLS: Record<1 | 2 | 3 | 4, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

export default function FilterSidebar({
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
}: FilterSidebarProps) {
  const [openPanel, setOpenPanel] = useState<FlyoutId | null>(null);
  const containerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const triggerRefs = useRef<Partial<Record<FlyoutId, HTMLButtonElement | null>>>({});

  const isFiltered =
    filters.search !== "" ||
    filters.brand !== "all" ||
    filters.manufacturer !== "all" ||
    filters.scale !== "all";

  const railItems: RailItem[] = [
    {
      id: "search",
      label: "Search",
      icon: Search,
      isActiveFilter: filters.search !== "",
    },
    {
      id: "brand",
      label: "Brand",
      icon: Car,
      isActiveFilter: filters.brand !== "all",
    },
    {
      id: "scale",
      label: "Scale",
      icon: Scale,
      isActiveFilter: filters.scale !== "all",
    },
    {
      id: "manufacturer",
      label: "Manufacturer",
      icon: Factory,
      isActiveFilter: filters.manufacturer !== "all",
    },
    {
      id: "view",
      label: "View",
      icon: LayoutGrid,
      isActiveFilter: false,
    },
  ];

  // Focus search input when opening the search flyout
  useEffect(() => {
    if (openPanel === "search") {
      const id = requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
      return () => cancelAnimationFrame(id);
    }
  }, [openPanel]);

  // Close flyout on Escape or outside click
  useEffect(() => {
    if (!openPanel) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const prevPanel = openPanel;
        setOpenPanel(null);
        triggerRefs.current[prevPanel]?.focus();
      }
    };

    const handleMouseDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenPanel(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, [openPanel]);

  const togglePanel = (id: FlyoutId) => {
    setOpenPanel((prev) => (prev === id ? null : id));
  };

  const activeItem = railItems.find((item) => item.id === openPanel);

  return (
    <aside
      ref={containerRef}
      aria-label="Collection filters and view controls"
      className="sticky top-24 z-30 w-16"
    >
      {/* Slim Frosted-Glass Rail */}
      <div className="glass-rail w-16 rounded-[32px] p-[10px] flex flex-col items-center gap-2">
        {railItems.map((item) => {
          const Icon = item.icon;
          const isOpen = openPanel === item.id;

          return (
            <button
              key={item.id}
              ref={(el) => {
                triggerRefs.current[item.id] = el;
              }}
              type="button"
              onClick={() => togglePanel(item.id)}
              data-active={isOpen ? "true" : undefined}
              aria-label={item.label}
              aria-expanded={isOpen}
              aria-haspopup="dialog"
              className="glass-item group relative w-11 h-11 rounded-full flex items-center justify-center text-white/90 cursor-pointer"
            >
              <Icon className="w-[18px] h-[18px]" />

              {item.isActiveFilter && (
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 right-1.5 w-2 h-2 rounded-full ${
                    isOpen
                      ? "bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)]"
                      : "bg-rose-500 shadow-[0_0_8px_rgba(225,29,72,0.9)]"
                  }`}
                />
              )}

              {!isOpen && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-full ml-3 px-2.5 py-1 rounded-lg bg-zinc-900/95 text-[11px] font-mono text-white/90 whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-150 shadow-lg ring-1 ring-white/15"
                >
                  {item.label}
                </span>
              )}
            </button>
          );
        })}

        <div aria-hidden="true" className="w-7 h-px bg-white/15 my-0.5" />

        {isFiltered && (
          <button
            type="button"
            onClick={() => {
              onReset();
              setOpenPanel(null);
            }}
            aria-label="Reset filters"
            className="glass-item group relative w-11 h-11 rounded-full flex items-center justify-center text-rose-300 hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-[17px] h-[17px]" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-full ml-3 px-2.5 py-1 rounded-lg bg-zinc-900/95 text-[11px] font-mono text-white/90 whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-150 shadow-lg ring-1 ring-white/15"
            >
              Reset
            </span>
          </button>
        )}

        <div
          aria-label={`Showing ${activeCount} of ${totalCount} models`}
          className="px-2 py-1 rounded-full bg-white/[0.08] text-[10px] font-mono font-semibold text-zinc-200 tabular-nums leading-none"
        >
          {activeCount}/{totalCount}
        </div>
      </div>

      {/* Sibling Frosted-Glass Flyout (never nested inside .glass-rail) */}
      <AnimatePresence>
        {openPanel && activeItem && (
          <motion.div
            key={openPanel}
            role="dialog"
            aria-label={`${activeItem.label} options`}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="glass-flyout absolute left-full top-0 ml-4 z-40 w-72 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-3xl p-4"
          >
            {/* Title Row */}
            <div className="flex items-center justify-between pb-3">
              <div className="flex items-center gap-2">
                <activeItem.icon className="w-4 h-4 text-rose-400" />
                <h2 className="text-xs font-bold text-white/90 uppercase tracking-wider font-mono">
                  {activeItem.label}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpenPanel(null)}
                aria-label={`Close ${activeItem.label} panel`}
                className="glass-item w-7 h-7 rounded-full flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div aria-hidden="true" className="h-px bg-white/10 mb-3" />

            {/* Search Panel */}
            {openPanel === "search" && (
              <div className="space-y-3">
                <label
                  htmlFor="rail-search-input"
                  className="text-[11px] font-mono uppercase tracking-wider text-zinc-300 block"
                >
                  Search Model
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-300 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="rail-search-input"
                    ref={searchInputRef}
                    type="text"
                    value={filters.search}
                    onChange={(e) => onFilterChange({ search: e.target.value })}
                    placeholder="Search Porsche, R34, GT3..."
                    className="glass-item w-full rounded-xl pl-9 pr-8 py-2.5 text-xs text-white/90 placeholder-zinc-300 focus:outline-none"
                  />
                  {filters.search !== "" && (
                    <button
                      type="button"
                      onClick={() => onFilterChange({ search: "" })}
                      aria-label="Clear search query"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-300 hover:text-white cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <p className="text-[11px] font-mono text-zinc-300">
                  Showing {activeCount} of {totalCount} models
                </p>
              </div>
            )}

            {/* Brand Panel */}
            {openPanel === "brand" && (
              <div className="max-h-72 overflow-y-auto pr-1 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onFilterChange({ brand: "all" });
                    setOpenPanel(null);
                  }}
                  data-active={filters.brand === "all" ? "true" : undefined}
                  className="glass-item px-3 py-1.5 rounded-xl text-xs font-mono font-medium text-white/90 cursor-pointer"
                >
                  All ({totalCount})
                </button>
                {brands.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => {
                      onFilterChange({ brand });
                      setOpenPanel(null);
                    }}
                    data-active={filters.brand === brand ? "true" : undefined}
                    className="glass-item px-3 py-1.5 rounded-xl text-xs font-mono font-medium text-white/90 cursor-pointer"
                  >
                    {brand}
                  </button>
                ))}
              </div>
            )}

            {/* Scale Panel */}
            {openPanel === "scale" && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onFilterChange({ scale: "all" });
                    setOpenPanel(null);
                  }}
                  data-active={filters.scale === "all" ? "true" : undefined}
                  className="glass-item px-3 py-1.5 rounded-xl text-xs font-mono font-medium text-white/90 cursor-pointer"
                >
                  All
                </button>
                {scales.map((scale) => (
                  <button
                    key={scale}
                    type="button"
                    onClick={() => {
                      onFilterChange({ scale });
                      setOpenPanel(null);
                    }}
                    data-active={filters.scale === scale ? "true" : undefined}
                    className="glass-item px-3 py-1.5 rounded-xl text-xs font-mono font-medium text-white/90 cursor-pointer"
                  >
                    {scale}
                  </button>
                ))}
              </div>
            )}

            {/* Manufacturer Panel */}
            {openPanel === "manufacturer" && (
              <div className="max-h-72 overflow-y-auto pr-1 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onFilterChange({ manufacturer: "all" });
                    setOpenPanel(null);
                  }}
                  data-active={filters.manufacturer === "all" ? "true" : undefined}
                  className="glass-item px-3 py-1.5 rounded-xl text-xs font-mono font-medium text-white/90 cursor-pointer"
                >
                  All
                </button>
                {manufacturers.map((manufacturer) => (
                  <button
                    key={manufacturer}
                    type="button"
                    onClick={() => {
                      onFilterChange({ manufacturer });
                      setOpenPanel(null);
                    }}
                    data-active={
                      filters.manufacturer === manufacturer ? "true" : undefined
                    }
                    className="glass-item px-3 py-1.5 rounded-xl text-xs font-mono font-medium text-white/90 cursor-pointer"
                  >
                    {manufacturer}
                  </button>
                ))}
              </div>
            )}

            {/* View Options Panel */}
            {openPanel === "view" && (
              <div className="space-y-5">
                {/* Desktop Grid */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                    <Monitor className="w-3.5 h-3.5" />
                    <span className="font-semibold uppercase tracking-wider">
                      Desktop Layout
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {([3, 4] as const).map((cols) => {
                      const isSelected = gridLayout.desktop === cols;
                      return (
                        <button
                          key={cols}
                          type="button"
                          onClick={() => onGridLayoutChange({ desktop: cols })}
                          data-active={isSelected ? "true" : undefined}
                          className="glass-item flex-1 flex flex-col items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono font-semibold text-white/90 cursor-pointer"
                        >
                          <div
                            className={`grid gap-0.5 ${
                              cols === 3 ? "grid-cols-3" : "grid-cols-4"
                            }`}
                          >
                            {Array.from({ length: cols * 2 }).map((_, i) => (
                              <div
                                key={i}
                                className={`w-2.5 h-1.5 rounded-sm ${
                                  isSelected ? "bg-white/90" : "bg-white/30"
                                }`}
                              />
                            ))}
                          </div>
                          <span>
                            {cols}×{cols}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mobile Grid */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                    <Smartphone className="w-3.5 h-3.5" />
                    <span className="font-semibold uppercase tracking-wider">
                      Mobile Layout
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {([1, 2, 3, 4] as const).map((cols) => {
                      const isSelected = gridLayout.mobile === cols;
                      return (
                        <button
                          key={cols}
                          type="button"
                          onClick={() => onGridLayoutChange({ mobile: cols })}
                          data-active={isSelected ? "true" : undefined}
                          className="glass-item flex-1 flex flex-col items-center gap-2 px-2 py-2 rounded-xl text-xs font-mono font-semibold text-white/90 cursor-pointer"
                        >
                          <div
                            className={`grid gap-0.5 ${MOBILE_GRID_COLS[cols]}`}
                          >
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
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                    <Hash className="w-3.5 h-3.5" />
                    <span className="font-semibold uppercase tracking-wider">
                      Per Page
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {([9, 12, 16, 20, 24] as const).map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => onGridLayoutChange({ perPage: count })}
                        data-active={
                          gridLayout.perPage === count ? "true" : undefined
                        }
                        className="glass-item px-3 py-1.5 rounded-xl text-xs font-mono font-bold text-white/90 cursor-pointer"
                      >
                        {count}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
