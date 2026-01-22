'use client';

import React from 'react';
import { Skeleton } from '@/shared/ui/Skeleton';

export function HeaderBelowSkeleton() {
    return (
        <div className="w-full bg-white">
            <div className="w-full px-4 pt-3 pb-3">
                <div className="flex items-center justify-between gap-3">
                    <Skeleton variant="solid" rounded="md" className="h-10 w-[65%]" />
                    <Skeleton variant="solid" rounded="md" className="h-10 w-32" />
                </div>
            </div>
        </div>
    );
}
