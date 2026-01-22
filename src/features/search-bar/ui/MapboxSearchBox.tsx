'use client';

import React from 'react';
import { SearchBox } from '@mapbox/search-js-react';

type Props = {
    onSelect: (feature: unknown) => void;
};

export function MapboxSearchBox({ onSelect }: Props) {
    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? '';

    return (
        <SearchBox
            accessToken={token}
            options={{
                language: 'de',
                country: 'at',
                types: 'address,district,place,locality,neighborhood,city,street,poi',
            }}
            onRetrieve={(res) => {
                // res.features usually exists
                onSelect(res);
            }}
        />
    );
}
