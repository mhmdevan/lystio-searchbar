'use client';

import React from 'react';
import { cx } from '@/shared/utils/cx';

type Props = {
    className?: string;
    rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full';
    variant?: 'shimmer' | 'solid';
};

const roundedMap: Record<NonNullable<Props['rounded']>, string> = {
    none: '',
    sm: 'rounded',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    full: 'rounded-full',
};

export function Skeleton({ className, rounded = 'md', variant = 'shimmer' }: Props) {
    const base = variant === 'shimmer' ? 'skeleton' : 'bg-[#F7F7FD]';
    return <div className={cx(base, roundedMap[rounded], className)} aria-hidden="true" />;
}
