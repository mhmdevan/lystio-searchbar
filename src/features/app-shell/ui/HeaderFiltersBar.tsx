'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';
import { cx } from '@/shared/utils/cx';

function FiltersIcon({ className }: { className?: string }) {
    return (
        <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="5" cy="5" r="2" stroke="currentColor" strokeWidth="1.6" />
            <path d="M8 5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M2 10h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="12" cy="10" r="2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
    );
}

function BellPlusIcon({ className }: { className?: string }) {
    return (
        <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
                d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
            <path
                d="M18 16H6c1.5-1.6 2-3 2-6 0-2.8 1.6-5 4-5s4 2.2 4 5c0 3 0.5 4.4 2 6Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            <path d="M19 5v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M16 8h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

function FilterChip({
    label,
    withIcon,
}: {
    label: string;
    withIcon?: 'filters';
}) {
    return (
        <button
            type="button"
            className={cx(
                'h-10 shrink-0 rounded border border-[#EEE7FF] bg-white px-3 text-sm font-medium text-neutral-900',
                'flex items-center gap-2',
            )}
        >
            {withIcon === 'filters' ? <FiltersIcon className="text-neutral-900" /> : null}
            <span className="whitespace-nowrap">{label}</span>
            <ChevronDown className="h-4 w-4 text-neutral-900" strokeWidth={2} />
        </button>
    );
}

function CreateAlertButton() {
    return (
        <button
            type="button"
            className={cx(
                'h-10 shrink-0 rounded-full bg-white px-4 text-sm font-medium text-neutral-900',
                'flex items-center gap-2',
            )}
            style={{
                boxShadow: '0px 4px 12.5px -1px #0000001A',
            }}
        >
            <BellPlusIcon className="text-[#A540F3]" />
            <span>Create Alert</span>
        </button>
    );
}

export function HeaderFiltersBar() {
    const labels = [
        'All Filters',
        'Size',
        'Room',
        'Furnishing',
        'Amenities',
        'Building',
        'Condition',
        'Listing',
        'Pets',
    ];

    return (
        <div className="w-full bg-white">
            <div className="w-full px-4 pt-3 pb-3">
                <div className="flex items-center gap-3">
                    <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
                        {labels.map((l) => (
                            <FilterChip key={l} label={l} withIcon={l === 'All Filters' ? 'filters' : undefined} />
                        ))}
                    </div>

                    <CreateAlertButton />
                </div>
            </div>
        </div>
    );
}
