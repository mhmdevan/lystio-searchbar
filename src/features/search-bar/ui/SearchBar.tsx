'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { SearchBarSkeleton } from './SearchBarSkeleton';
import { SearchBarCollapsed } from './SearchBarCollapsed';

type Props = {
  loading?: boolean;
  autoLoadMs?: number;
};

type LoadStatus = 'loading' | 'ready';

export function SearchBar({ loading = false, autoLoadMs = 5000 }: Props) {
  const [status, setStatus] = useState<LoadStatus>(loading ? 'loading' : 'ready');

  const [mapArea, setMapArea] = useState<string | null>(null);

  const categoryLabel = useMemo(() => 'Apartments', []);
  const priceLabel = useMemo(() => 'Any Price', []);

  useEffect(() => {
    if (!loading) {
      setStatus('ready');
      if (mapArea === null) setMapArea('Baden bei Wien');
      return;
    }

    setStatus('loading');
    setMapArea(null);

    const t = window.setTimeout(() => {
      setMapArea('Baden bei Wien');
      setStatus('ready');
    }, autoLoadMs);

    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, autoLoadMs]);

  if (status === 'loading') {
    return <SearchBarSkeleton />;
  }

  return (
    <SearchBarCollapsed
      mapArea={mapArea}
      onClearMapArea={() => setMapArea(null)}
      categoryLabel={categoryLabel}
      priceLabel={priceLabel}
    />
  );
}
