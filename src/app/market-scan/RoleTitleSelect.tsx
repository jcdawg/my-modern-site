"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import type { RoleGroup } from "@/lib/market-scan";

const inputClasses =
    "w-full px-4 py-3 rounded-xl border border-grey-200 bg-white text-navy-900 placeholder:text-grey-400 focus:outline-none focus:border-blue-accent focus:ring-1 focus:ring-blue-accent/20 transition-all text-sm";

type RoleTitleSelectProps = {
    id: string;
    groups: RoleGroup[];
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
};

export default function RoleTitleSelect({
    id,
    groups,
    value,
    onChange,
    disabled = false,
}: RoleTitleSelectProps) {
    const listId = useId();
    const rootRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLInputElement>(null);
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);

    const flat = useMemo(() => {
        const q = query.trim().toLowerCase();
        const rows: { category: string; title: string }[] = [];
        for (const group of groups) {
            for (const title of group.titles) {
                if (!q || title.toLowerCase().includes(q) || group.category.toLowerCase().includes(q)) {
                    rows.push({ category: group.category, title });
                }
            }
        }
        return rows;
    }, [groups, query]);

    const safeActiveIndex = flat.length === 0 ? 0 : Math.min(activeIndex, flat.length - 1);

    useEffect(() => {
        if (!open) return;
        const onDoc = (e: MouseEvent) => {
            if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("mousedown", onDoc);
        return () => document.removeEventListener("mousedown", onDoc);
    }, [open]);

    const openList = () => {
        if (disabled) return;
        setQuery("");
        setActiveIndex(0);
        setOpen(true);
        queueMicrotask(() => searchRef.current?.focus());
    };

    const selectTitle = (title: string) => {
        onChange(title);
        setOpen(false);
    };

    const onTriggerKeyDown = (e: React.KeyboardEvent) => {
        if (disabled) return;
        if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openList();
        }
    };

    const onListKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Escape") {
            e.preventDefault();
            setOpen(false);
            return;
        }
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((i) => Math.min(i + 1, Math.max(flat.length - 1, 0)));
            return;
        }
        if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((i) => Math.max(i - 1, 0));
            return;
        }
        if (e.key === "Enter") {
            e.preventDefault();
            const row = flat[safeActiveIndex];
            if (row) selectTitle(row.title);
        }
    };

    let lastCategory = "";

    return (
        <div ref={rootRef} className="relative">
            <button
                type="button"
                id={id}
                disabled={disabled}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={listId}
                onClick={() => (open ? setOpen(false) : openList())}
                onKeyDown={onTriggerKeyDown}
                className={`${inputClasses} flex items-center justify-between gap-3 text-left disabled:opacity-60`}
            >
                <span className={value ? "text-navy-900" : "text-grey-400"}>
                    {value || "Select a role title"}
                </span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-grey-500 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>

            {open ? (
                <div
                    className="absolute z-30 mt-2 w-full overflow-hidden rounded-xl border border-grey-200 bg-white shadow-lg"
                    onKeyDown={onListKeyDown}
                >
                    <div className="border-b border-grey-100 p-2">
                        <label className="sr-only" htmlFor={`${id}-search`}>
                            Search role titles
                        </label>
                        <div className="relative">
                            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-grey-400" aria-hidden="true" />
                            <input
                                ref={searchRef}
                                id={`${id}-search`}
                                type="search"
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setActiveIndex(0);
                                }}
                                placeholder="Search titles"
                                autoComplete="off"
                                className="w-full rounded-lg border border-grey-200 bg-white py-2.5 pl-9 pr-3 text-sm text-navy-900 placeholder:text-grey-400 focus:border-blue-accent focus:outline-none focus:ring-1 focus:ring-blue-accent/20"
                            />
                        </div>
                    </div>
                    <ul
                        id={listId}
                        role="listbox"
                        aria-labelledby={id}
                        className="max-h-64 overflow-y-auto py-1"
                    >
                        {flat.length === 0 ? (
                            <li className="px-4 py-3 text-sm text-grey-500">No matching titles. Use the custom field below.</li>
                        ) : (
                            flat.map((row, index) => {
                                const showCategory = row.category !== lastCategory;
                                lastCategory = row.category;
                                const selected = row.title === value;
                                const active = index === safeActiveIndex;
                                return (
                                    <li key={`${row.category}-${row.title}`} role="presentation">
                                        {showCategory ? (
                                            <div className="sticky top-0 bg-grey-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-grey-500">
                                                {row.category}
                                            </div>
                                        ) : null}
                                        <button
                                            type="button"
                                            role="option"
                                            aria-selected={selected}
                                            className={`flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm ${
                                                active ? "bg-blue-accent/10 text-navy-900" : "text-navy-700"
                                            } ${selected ? "font-semibold" : "font-medium"} hover:bg-blue-accent/10`}
                                            onMouseEnter={() => setActiveIndex(index)}
                                            onClick={() => selectTitle(row.title)}
                                        >
                                            <span>{row.title}</span>
                                            {selected ? <Check className="h-4 w-4 text-blue-accent" aria-hidden="true" /> : null}
                                        </button>
                                    </li>
                                );
                            })
                        )}
                    </ul>
                </div>
            ) : null}

            <select
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            >
                <option value="">Select a role title</option>
                {groups.map((group) => (
                    <optgroup key={group.category} label={group.category}>
                        {group.titles.map((title) => (
                            <option key={title} value={title}>
                                {title}
                            </option>
                        ))}
                    </optgroup>
                ))}
            </select>
        </div>
    );
}
