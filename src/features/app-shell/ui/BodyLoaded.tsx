'use client';

import React from 'react';
import { ListingsHeaderBar } from './ListingsHeaderBar';
import { Skeleton } from '@/shared/ui/Skeleton';
import { MapView } from '@/features/map/ui/MapView';

function ListingCardStub() {
    return (
        <div className="w-full rounded-2xl border border-[#EEE7FF] bg-white p-3">
            {/* فعلاً استاب */}
            <Skeleton variant="solid" rounded="lg" className="h-32 w-full" />
            <Skeleton variant="solid" rounded="md" className="mt-3 h-5 w-1/2" />
            <Skeleton variant="solid" rounded="md" className="mt-2 h-4 w-[40%]" />
            <div className="mt-3 h-4" />
            <div className="h-4" />
        </div>
    );
}

export function BodyLoaded() {
    return (
        <div className="w-full">
            <div className="flex w-full gap-0">
                <div className="w-[65%]">
                    <MapView className="h-[760px] w-full" />
                </div>

                <div className="w-[35%] bg-white">
                    <div className="p-4">
                        <ListingsHeaderBar />

                        <div className="mt-4 h-px w-full bg-[#EEE7FF]" />

                        <div className="mt-4 grid grid-cols-2 gap-3">
                            <ListingCardStub />
                            <ListingCardStub />
                            <ListingCardStub />
                            <ListingCardStub />
                            <ListingCardStub />
                            <ListingCardStub />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
