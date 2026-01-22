'use client';

import React from 'react';
import type { RentType } from '../domain/types';
import { cx } from '@/shared/utils/cx';

type Props = {
    value: RentType;
    onChange: (v: RentType) => void;
};

const items: Array<{ key: RentType; label: string }> = [
    { key: 'rent', label: 'Rent' },
    { key: 'buy', label: 'Buy' },
    { key: 'ai', label: 'Lystio AI' },
];

export function ActionToggle({ value, onChange }: Props) {
    return (
        <div className="inline-flex rounded-full bg-neutral-100 p-1">
            {items.map((it) => {
                const active = it.key === value;
                return (
                    <button
                        key={it.key}
                        type="button"
                        onClick={() => onChange(it.key)}
                        className={cx(
                            'h-8 rounded-full px-3 text-sm transition',
                            active ? 'bg-white shadow-sm text-neutral-900' : 'text-neutral-600 hover:text-neutral-900',
                        )}
                    >
                        {it.label}
                    </button>
                );
            })}
        </div>
    );
}
