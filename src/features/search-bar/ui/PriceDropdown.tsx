'use client';

import React from 'react';
import { Popover } from './components/Popover';
import { cx } from '@/shared/utils/cx';
import type { PriceMode } from '../domain/types';

type Props = {
    open: boolean;
    onOpen: () => void;
    onClose: () => void;

    min: number | null;
    max: number | null;
    onMinChange: (v: number | null) => void;
    onMaxChange: (v: number | null) => void;

    priceMode: PriceMode;
    onToggleMode: () => void;
};

function parseNum(v: string): number | null {
    const t = v.trim();
    if (!t) return null;
    const n = Number(t);
    return Number.isFinite(n) ? n : null;
}

export function PriceDropdown({
    open,
    onOpen,
    onClose,
    min,
    max,
    onMinChange,
    onMaxChange,
    priceMode,
    onToggleMode,
}: Props) {
    const label = min !== null || max !== null ? `€${min ?? '—'} – €${max ?? '—'}` : 'Select price…';

    return (
        <Popover
            open={open}
            onClose={onClose}
            className="w-full"
            align="right"
            trigger={({ ref, 'aria-expanded': ariaExpanded }) => (
                <button
                    ref={ref}
                    type="button"
                    onClick={open ? onClose : onOpen}
                    aria-expanded={ariaExpanded}
                    className={cx(
                        'flex h-12 w-full items-center justify-between rounded-xl border border-[#EEE7FF] px-3 text-left transition',
                        open ? 'border-neutral-300 bg-white' : 'border-[#EEE7FF] bg-white hover:border-neutral-300',
                    )}
                >
                    <div className="min-w-0 flex-1">
                        <div className="text-xs text-neutral-500">Price</div>
                        <div className="mt-0.5 truncate text-sm text-neutral-900">{label}</div>
                    </div>
                    <div className="text-neutral-400">▾</div>
                </button>
            )}
        >
            <div className="p-3">
                <div className="flex items-center justify-between">
                    <div className="text-xs font-medium text-neutral-700">Range</div>
                    <button
                        type="button"
                        onClick={onToggleMode}
                        className="rounded-full bg-neutral-100 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-200"
                    >
                        {priceMode === 'total' ? 'Total' : 'Per sqm'}
                    </button>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                    <label className="flex flex-col gap-1">
                        <span className="text-xs text-neutral-500">Min</span>
                        <input
                            inputMode="numeric"
                            value={min ?? ''}
                            onChange={(e) => onMinChange(parseNum(e.target.value))}
                            placeholder="e.g. 800"
                            className="h-10 rounded-xl border border-[#EEE7FF] px-3 text-sm outline-none focus:border-neutral-300"
                        />
                    </label>

                    <label className="flex flex-col gap-1">
                        <span className="text-xs text-neutral-500">Max</span>
                        <input
                            inputMode="numeric"
                            value={max ?? ''}
                            onChange={(e) => onMaxChange(parseNum(e.target.value))}
                            placeholder="e.g. 1200"
                            className="h-10 rounded-xl border border-[#EEE7FF] px-3 text-sm outline-none focus:border-neutral-300"
                        />
                    </label>
                </div>

                <div className="mt-3 rounded-xl bg-neutral-50 p-2 text-xs text-neutral-500">
                    Next: office/commercial special price UI + collapse header variants (rent/buy/extreme).
                </div>
            </div>
        </Popover>
    );
}
