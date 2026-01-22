'use client';

import React from 'react';
import { Skeleton } from '@/shared/ui/Skeleton';
import { cx } from '@/shared/utils/cx';

type Props = {
    className?: string;
};

export function SearchBarSkeleton({ className }: Props) {
    return (
        <div className={cx('w-full', className)}>
            <div
                className={cx(
                    'ly-shadow-soft',
                    'flex w-full items-center rounded-full border bg-white',
                    'border-[#EEE7FF]',
                    'px-1.5 py-1', 
                )}
            >
                <div className="flex min-w-0 flex-1 overflow-hidden rounded-full divide-x divide-[#EEE7FF]">
                    <div className="flex flex-1 items-center px-2.5">
                        <Skeleton variant="solid" rounded="md" className="h-6 w-full bg-[#F7F7FD]" />
                    </div>
                    <div className="flex flex-1 items-center px-2.5">
                        <Skeleton variant="solid" rounded="md" className="h-6 w-full bg-[#F7F7FD]" />
                    </div>
                    <div className="flex flex-1 items-center px-2.5">
                        <Skeleton variant="solid" rounded="md" className="h-6 w-full bg-[#F7F7FD]" />
                    </div>
                </div>

                {/* Magnifier button (closer to border + smaller) */}
                <div className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#A540F3]">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                            d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                            stroke="white"
                            strokeWidth="2"
                        />
                        <path
                            d="M16.5 16.5 21 21"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>
            </div>
        </div>
    );
}
