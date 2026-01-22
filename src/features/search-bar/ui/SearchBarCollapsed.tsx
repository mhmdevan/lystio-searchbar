'use client';

import React, { useMemo } from 'react';
import { cx } from '@/shared/utils/cx';

type Props = {
    mapArea: string | null;
    onClearMapArea: () => void;

    categoryLabel: string;
    priceLabel: string;
};

function truncateWithDots(text: string, keep = 9) {
    const t = text.trim();
    if (t.length <= keep) return t;
    return `${t.slice(0, keep).trimEnd()}...`;
}

export function SearchBarCollapsed({ mapArea, onClearMapArea, categoryLabel, priceLabel }: Props) {
    const mapAreaShort = useMemo(() => (mapArea ? truncateWithDots(mapArea, 9) : null), [mapArea]);

    return (
        <div
            className={cx(
                'ly-shadow-soft',
                'flex w-full items-center rounded-full border bg-white',
                'border-[#EEE7FF]',
                'px-1.5 py-1',
            )}
        >
            <div className="flex min-w-0 flex-1 overflow-hidden rounded-full divide-x divide-[#EEE7FF]">
                <div className="flex min-w-0 flex-1 items-center gap-2 px-2.5">
                    {mapArea ? (
                        <span
                            className={cx(
                                'inline-flex min-w-0 items-center gap-2 rounded-full bg-[#F6ECFE] px-2 py-1',
                            )}
                            title={mapArea}
                        >
                            <span className="max-w-[110px] truncate text-xs font-medium text-neutral-900">
                                {mapAreaShort}
                            </span>

                            <button
                                type="button"
                                onClick={onClearMapArea}
                                className="flex h-5 w-5 items-center justify-center rounded-full bg-[#A440F1]"
                                aria-label="Remove map area"
                            >
                                <span className="text-[12px] leading-none text-[#F6ECFE]">×</span>
                            </button>
                        </span>
                    ) : (
                        <>
                            <span className="text-xs text-neutral-500">Map Area</span>
                            <span className="text-sm text-neutral-400">Select…</span>
                        </>
                    )}
                </div>

                <div className="flex min-w-0 flex-1 items-center px-2.5">
                    <span className="truncate text-sm font-medium text-neutral-900">{categoryLabel}</span>
                </div>

                <div className="flex min-w-0 flex-1 items-center px-2.5">
                    <span className="truncate text-sm text-neutral-700">{priceLabel}</span>
                </div>
            </div>

            <button
                type="button"
                className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#A540F3]"
                aria-label="Search"
            >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                        d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                        stroke="white"
                        strokeWidth="2"
                    />
                    <path d="M16.5 16.5 21 21" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
            </button>
        </div>
    );
}
