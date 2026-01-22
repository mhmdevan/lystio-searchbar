'use client';

import React, { useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { cx } from '@/shared/utils/cx';

type ViewMode = 'split' | 'grid';

function SplitSquareIcon({ className }: { className?: string }) {
    return (
        <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="2" />
            <path d="M12 5v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

function Grid3x3Icon({ className }: { className?: string }) {
    return (
        <svg className={className} width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            {Array.from({ length: 3 }).map((_, row) =>
                Array.from({ length: 3 }).map((__, col) => {
                    const x = 2 + col * 5;
                    const y = 2 + row * 5;
                    return <rect key={`${row}-${col}`} x={x} y={y} width="3" height="3" rx="0.8" fill="currentColor" />;
                }),
            )}
        </svg>
    );
}

export function ListingsHeaderBar() {
    const [view, setView] = useState<ViewMode>('grid');

    return (
        <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 truncate text-sm font-medium text-neutral-900">
                <span className="font-semibold">321</span> Apartments to Rent in Vienna
            </div>

            <div className="flex items-center gap-2">
                <div
                    className="flex h-10 items-center rounded-full border-2 border-white bg-white p-1"
                    style={{ boxShadow: '0px 4px 12.5px -2px #00000026' }}
                >
                    <button
                        type="button"
                        onClick={() => setView('split')}
                        aria-label="Split view"
                        className={cx(
                            'flex h-8 w-8 items-center justify-center rounded-full',
                            view === 'split' ? 'bg-[#F7F7FD]' : 'bg-transparent',
                        )}
                    >
                        <SplitSquareIcon className="text-neutral-900" />
                    </button>

                    <button
                        type="button"
                        onClick={() => setView('grid')}
                        aria-label="Grid view"
                        className={cx(
                            'flex h-8 w-8 items-center justify-center rounded-full',
                            view === 'grid' ? 'bg-[#F7F7FD]' : 'bg-transparent',
                        )}
                    >
                        <Grid3x3Icon className="text-neutral-900" />
                    </button>
                </div>

                <button
                    type="button"
                    className="flex h-10 items-center gap-2 rounded-full border-2 border-white bg-white px-3 text-sm font-medium text-neutral-900"
                    style={{ boxShadow: '0px 4px 12.5px -1px #0000001A' }}
                >
                    <ArrowUpDown className="h-[18px] w-[18px] text-neutral-900" strokeWidth={2} />
                    <span>Price (Low to high)</span>
                </button>
            </div>
        </div>
    );
}
