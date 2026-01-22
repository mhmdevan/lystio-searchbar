'use client';

import React, { useMemo } from 'react';
import { Popover } from './components/Popover';
import { cx } from '@/shared/utils/cx';
import type { DistrictSelection } from '../domain/types';

type Props = {
    open: boolean;
    onOpen: () => void;
    onClose: () => void;

    query: string;
    onQueryChange: (v: string) => void;

    selected: DistrictSelection[];
    onRemoveTag: (id: string) => void;

    // base: we use mock options for now
    onSelectMockDistrict: (d: DistrictSelection) => void;
};

const MOCK_DISTRICTS: DistrictSelection[] = [
    { id: 'osm:mock:innere-stadt', label: 'Innere Stadt', source: 'boundary' },
    { id: 'osm:mock:leopoldstadt', label: 'Leopoldstadt', source: 'boundary' },
    { id: 'osm:mock:landstrasse', label: 'Landstraße', source: 'boundary' },
];

export function LocationDropdown({
    open,
    onOpen,
    onClose,
    query,
    onQueryChange,
    selected,
    onRemoveTag,
    onSelectMockDistrict,
}: Props) {
    const hasTags = selected.length > 0;

    const inputPlaceholder = useMemo(() => {
        if (hasTags) return 'Add another district…';
        return 'Search location…';
    }, [hasTags]);

    return (
        <Popover
            open={open}
            onClose={onClose}
            className="w-full"
            trigger={({ ref, 'aria-expanded': ariaExpanded }) => (
                <button
                    ref={ref}
                    type="button"
                    onClick={open ? onClose : onOpen}
                    aria-expanded={ariaExpanded}
                    className={cx(
                        'flex h-12 w-full items-center gap-2 rounded-xl border border-[#EEE7FF] px-3 text-left transition',
                        open ? 'border-neutral-300 bg-white' : 'border-[#EEE7FF] bg-white hover:border-neutral-300',
                    )}
                >
                    <div className="min-w-0 flex-1">
                        <div className="text-xs text-neutral-500">Location</div>

                        <div className="mt-0.5 flex flex-wrap items-center gap-1">
                            {selected.slice(0, 3).map((t) => (
                                <span
                                    key={t.id}
                                    className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2 py-1 text-xs text-neutral-700"
                                >
                                    {t.label}
                                    <span
                                        role="button"
                                        tabIndex={0}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onRemoveTag(t.id);
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                onRemoveTag(t.id);
                                            }
                                        }}
                                        className="cursor-pointer select-none rounded-full px-1 text-neutral-500 hover:text-neutral-900"
                                        aria-label={`Remove ${t.label}`}
                                    >
                                        ×
                                    </span>
                                </span>
                            ))}

                            {selected.length > 3 && (
                                <span className="rounded-full bg-neutral-100 px-2 py-1 text-xs text-neutral-700">
                                    +{selected.length - 3}
                                </span>
                            )}

                            <span className="min-w-[120px] flex-1">
                                <input
                                    value={query}
                                    onChange={(e) => onQueryChange(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    placeholder={inputPlaceholder}
                                    className="w-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 outline-none"
                                />
                            </span>
                        </div>
                    </div>

                    <div className="text-neutral-400">▾</div>
                </button>
            )}
        >
            <div className="p-3">
                <div className="text-xs font-medium text-neutral-700">Suggestions (base)</div>
                <div className="mt-2 space-y-1">
                    {MOCK_DISTRICTS.map((d) => (
                        <button
                            key={d.id}
                            type="button"
                            onClick={() => onSelectMockDistrict(d)}
                            className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-sm text-neutral-800 hover:bg-neutral-50"
                        >
                            <span>{d.label}</span>
                            <span className="text-xs text-neutral-400">{d.source}</span>
                        </button>
                    ))}
                </div>

                <div className="mt-3 rounded-xl bg-neutral-50 p-2 text-xs text-neutral-500">
                    Next: recent searches + boundaries API + Mapbox autocomplete.
                </div>
            </div>
        </Popover>
    );
}
