'use client';

import { useEffect } from 'react';

type DomRefLike = { current: HTMLElement | null };
type AnyEvent = MouseEvent | TouchEvent;

export function useOutsideClick(
    refs: readonly DomRefLike[],
    onOutside: () => void,
    enabled: boolean,
) {
    useEffect(() => {
        if (!enabled) return;

        const handler = (e: AnyEvent) => {
            const target = e.target as Node | null;
            if (!target) return;

            const clickedInside = refs.some((r) => {
                const el = r.current;
                return el ? el.contains(target) : false;
            });

            if (!clickedInside) onOutside();
        };

        document.addEventListener('mousedown', handler);
        document.addEventListener('touchstart', handler, { passive: true });

        return () => {
            document.removeEventListener('mousedown', handler);
            document.removeEventListener('touchstart', handler);
        };
    }, [enabled, onOutside, refs]);
}
