"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";

interface SearchableNameSelectProps {
  id?: string;
  name?: string;
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  invalid?: boolean;
  describedBy?: string;
}

export default function SearchableNameSelect({
  id,
  name = "name",
  label,
  options,
  value,
  onChange,
  placeholder = "Select or search a name...",
  required = false,
  invalid = false,
  describedBy,
}: SearchableNameSelectProps) {
  const generatedId = useId();
  const controlId = id ?? `name-select-${generatedId}`;
  const listboxId = `${controlId}-listbox`;

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const sortedOptions = useMemo(
    () =>
      [...options].sort((a, b) =>
        a.localeCompare(b, "id", { sensitivity: "base" })
      ),
    [options]
  );

  const filteredOptions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return sortedOptions;
    return sortedOptions.filter((opt) => opt.toLowerCase().includes(trimmed));
  }, [query, sortedOptions]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const activeEl = optionRefs.current[highlightedIndex];
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [highlightedIndex, isOpen]);

  const openDropdown = () => {
    setQuery("");
    const currentIdx = value ? sortedOptions.indexOf(value) : 0;
    setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
    setIsOpen(true);
  };

  const closeDropdown = (restoreFocus = false) => {
    setIsOpen(false);
    setQuery("");
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  };

  const selectOption = (selected: string) => {
    onChange(selected);
    closeDropdown(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDropdown();
      }
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      closeDropdown(true);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filteredOptions.length === 0 ? 0 : (prev + 1) % filteredOptions.length
      );
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filteredOptions.length === 0
          ? 0
          : (prev - 1 + filteredOptions.length) % filteredOptions.length
      );
      return;
    }

    if (e.key === "Enter") {
      e.preventDefault();
      const target = filteredOptions[highlightedIndex];
      if (target) {
        selectOption(target);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      <label
        htmlFor={controlId}
        className="block text-sm font-medium text-slate-100 mb-1.5"
      >
        {label}
        {required && (
          <span className="text-[#F27482] ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <input type="hidden" name={name} value={value} />

      <div className="relative">
        <button
          ref={triggerRef}
          id={controlId}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-describedby={describedBy}
          onClick={() => (isOpen ? closeDropdown(false) : openDropdown())}
          className={`w-full min-h-12 px-4 py-3 pr-14 text-left rounded-xl border bg-[#071324]/85 shadow-inner transition duration-150 flex items-center justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C872] ${
            invalid
              ? "border-[#F27482] ring-2 ring-[#F27482]/20"
              : isOpen
              ? "border-[#E8C872] ring-2 ring-[#E8C872]/20"
              : "border-white/15 hover:border-[#E8C872]/50"
          }`}
        >
          <span
            className={`truncate text-base ${
              value ? "text-white font-medium" : "text-slate-400"
            }`}
          >
            {value || placeholder}
          </span>
        </button>

        <div className="absolute inset-y-0 right-2 flex items-center gap-1">
          {value && (
            <button
              type="button"
              aria-label="Clear selected name"
              onClick={(e) => {
                e.stopPropagation();
                onChange("");
                triggerRef.current?.focus();
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-[#F27482] hover:bg-white/10 transition focus-visible:outline-2 focus-visible:outline-[#E8C872]"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          )}
          <span className="pointer-events-none p-1 text-[#E8C872]/80">
            <svg
              className={`w-4 h-4 transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </div>
      </div>

      {isOpen && (
        <div className="dropdown-panel absolute z-30 mt-2 w-full rounded-xl border border-white/15 bg-[#0B1D35] shadow-[0_24px_54px_-12px_rgba(0,0,0,0.8)] overflow-hidden">
          <div className="p-2 border-b border-white/10 bg-[#071324]/90">
            <div className="relative">
              <svg
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
                  clipRule="evenodd"
                />
              </svg>
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlightedIndex(0);
                }}
                placeholder="Type to search a name..."
                aria-label="Search name"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                className="w-full pl-9 pr-3 py-2 text-base rounded-lg border border-white/15 bg-[#0D223D] text-white placeholder:text-slate-400 focus:outline-none focus:border-[#E8C872] focus:ring-2 focus:ring-[#E8C872]/20"
              />
            </div>
          </div>

          <div
            id={listboxId}
            role="listbox"
            aria-label={label}
            className="max-h-52 sm:max-h-60 overflow-y-auto overscroll-contain py-1"
          >
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-6 text-center text-sm text-slate-400">
                No results for &ldquo;{query}&rdquo;
              </div>
            ) : (
              filteredOptions.map((option, index) => {
                const isSelected = option === value;
                const isHighlighted = index === highlightedIndex;
                return (
                  <button
                    key={option}
                    ref={(el) => {
                      optionRefs.current[index] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    onClick={() => selectOption(option)}
                    className={`w-full px-4 py-2.5 text-left text-base flex items-center justify-between transition-colors ${
                      isHighlighted
                        ? "bg-white/10 text-white"
                        : "text-slate-200"
                    } ${isSelected ? "font-semibold text-[#F3D88B]" : ""}`}
                  >
                    <span className="truncate">{option}</span>
                    {isSelected && (
                      <svg
                        className="w-4 h-4 text-[#F3D88B] shrink-0"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
