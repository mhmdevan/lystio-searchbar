'use client';

import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';

type Props = {
    className?: string;
    center?: [number, number]; // [lng, lat]
    zoom?: number;
};

export function MapView({ className, center = [16.3738, 48.2082], zoom = 11 }: Props) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const mapRef = useRef<mapboxgl.Map | null>(null);

    useEffect(() => {
        const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
        console.log(token)
        if (!token) {
            return;
        }

        if (!containerRef.current) return;
        if (mapRef.current) return; 

        mapboxgl.accessToken = token;

        const map = new mapboxgl.Map({
            container: containerRef.current,
            style: 'mapbox://styles/mapbox/streets-v12',
            center,
            zoom,
        });

        mapRef.current = map;

        map.addControl(new mapboxgl.NavigationControl({ visualizePitch: true }), 'top-right');

        return () => {
            map.remove();
            mapRef.current = null;
        };
    }, [center, zoom]);

    return <div ref={containerRef} className={className ?? 'h-full w-full'} />;
}
