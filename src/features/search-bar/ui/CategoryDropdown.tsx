'use client';

import React from 'react';
import { Popover } from './components/Popover';
import { cx } from '@/shared/utils/cx';
import type { CategoryItem } from '../domain/types';
import { CATEGORIES } from '../domain/catalog';

type Props = {
    open: boolean;
    onOpen: () => void;
    onClose: () => void;

    value: CategoryItem | null;
    onChange: (v: CategoryItem | null) => void;
};

export function CategoryDropdown({ open, onOpen, onClose, value, onChange }: Props) {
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
                        'flex h-12 w-full items-center justify-between rounded-xl border border-[#EEE7FF] px-3 text-left transition',
                        open ? 'border-neutral-300 bg-white' : 'border-[#EEE7FF] bg-white hover:border-neutral-300',
                    )}
                >
                    <div className="min-w-0 flex-1">
                        <div className="text-xs text-neutral-500">Category</div>
                        <div className="mt-0.5 truncate text-sm text-neutral-900">
                            {value ? value.name : 'Select category…'}
                        </div>
                    </div>
                    <div className="text-neutral-400">▾</div>
                </button>
            )}
        >
            <div className="p-3">
                <div className="flex items-center justify-between">
                    <div className="text-xs font-medium text-neutral-700">Categories</div>
                    <button
                        type="button"
                        className="text-xs text-neutral-500 hover:text-neutral-900"
                        onClick={() => onChange(null)}
                    >
                        Clear
                    </button>
                </div>

                <div className="mt-2 max-h-72 overflow-auto">
                    {CATEGORIES.map((c) => {
                        const active = value?.id === c.id;
                        return (
                            <button
                                key={c.id}
                                type="button"
                                onClick={() => onChange(c)}
                                className={cx(
                                    'flex w-full items-center justify-between rounded-lg px-2 py-2 text-sm',
                                    active ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-800 hover:bg-neutral-50',
                                )}
                            >
                                <span>{c.name}</span>
                                {active ? <span className="text-xs text-neutral-500">Selected</span> : null}
                            </button>
                        );
                    })}
                </div>
            </div>
        </Popover>
    );
}
