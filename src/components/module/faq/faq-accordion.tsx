"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [category, setCategory] = useState<string>("All");

  const categories = [
    "All",
    ...Array.from(new Set(items.map((item) => item.category))),
  ];

  const visibleItems =
    category === "All"
      ? items
      : items.filter((item) => item.category === category);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setOpenIndex(0);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? "border border-blue-600 bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary"
                  : "border border-slate-300/80 bg-white text-slate-700 shadow-skeuo-sm hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {visibleItems.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-skeuo-sm transition-all"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                    {item.category}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">
                    {item.question}
                  </h3>
                </div>
                <ChevronDown
                  className={`size-4.5 shrink-0 text-slate-400 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-blue-600" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4 text-xs leading-relaxed text-slate-600">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
