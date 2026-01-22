'use client';

import React from 'react';
import { Skeleton } from '@/shared/ui/Skeleton';
import { cx } from '@/shared/utils/cx';

function ListingCardSkeleton() {
    return (
        <div className="w-full rounded-2xl border border-[#EEE7FF] bg-white p-3">
            <Skeleton variant="solid" rounded="lg" className="h-32 w-full" />

            <Skeleton variant="solid" rounded="md" className="mt-3 h-5 w-1/2" />
            <Skeleton variant="solid" rounded="md" className="mt-2 h-4 w-[40%]" />

            <div className="mt-3 h-4" />
            <div className="h-4" />
        </div>
    );
}

export function BodySkeleton({ className }: { className?: string }) {
    return (
        <div className={cx('w-full', className)}>
            <div className="flex w-full gap-0">
                <div className="w-[65%]">
                    <Skeleton variant="solid" rounded="none" className="h-[760px] w-full" />
                </div>

                <div className="w-[35%] bg-white">
                    <div className="p-4">
                        <div className="flex items-center justify-between gap-3">
                            <Skeleton variant="solid" rounded="md" className="h-10 w-[70%]" />
                            <Skeleton variant="solid" rounded="md" className="h-10 w-28" />
                        </div>

                        <Skeleton variant="solid" rounded="none" className="mt-4 h-px w-full" />

                        <div className="mt-4 grid grid-cols-2 gap-3">
                            <ListingCardSkeleton />
                            <ListingCardSkeleton />
                            <ListingCardSkeleton />
                            <ListingCardSkeleton />
                            <ListingCardSkeleton />
                            <ListingCardSkeleton />
                            <ListingCardSkeleton />
                            <ListingCardSkeleton />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
