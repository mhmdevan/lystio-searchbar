'use client';

import React, { useMemo, useRef } from 'react';
import { cx } from '@/shared/utils/cx';
import { useOutsideClick } from '@/shared/hooks/useOutsideClick';
import { useEscapeKey } from '@/shared/hooks/useEscapeKey';

type TriggerProps = {
    ref: React.RefObject<HTMLButtonElement>;
    'aria-expanded': boolean;
};

type Props = {
    open: boolean;
    onClose: () => void;
    trigger: (p: TriggerProps) => React.ReactNode;
    children: React.ReactNode;
    align?: 'left' | 'right';
    className?: string;
};

export function Popover({
    open,
    onClose,
    trigger,
    children,
    align = 'left',
    className,
}: Props) {
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const contentRef = useRef<HTMLDivElement | null>(null);

    const outsideRefs = useMemo(() => [triggerRef, contentRef] as const, []);

    useOutsideClick(outsideRefs, onClose, open);
    useEscapeKey(onClose, open);

    const positionCls = useMemo(() => (align === 'left' ? 'left-0' : 'right-0'), [align]);

    return (
        <div className={cx('relative', className)}>
            {trigger({ ref: triggerRef as React.RefObject<HTMLButtonElement>, 'aria-expanded': open })}

            <div
                ref={contentRef}
                className={cx(
                    'absolute z-50 mt-2 w-[min(420px,calc(100vw-24px))]',
                    positionCls,
                    'origin-top rounded-2xl border border-[#EEE7FF] bg-white shadow-lg',
                    'transition-all duration-200 ease-out',
                    open
                        ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
                        : 'pointer-events-none -translate-y-1 scale-[0.98] opacity-0',
                )}
                role="dialog"
                aria-hidden={!open}
            >
                {children}
            </div>
        </div>
    );
}
