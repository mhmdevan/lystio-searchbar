'use client';

import React, { useEffect, useState } from 'react';
import { AppHeader, BodySkeleton, BodyLoaded } from '@/features/app-shell/ui';

export default function Page() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 5000);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <AppHeader user={null} searchLoading={loading} />
      {loading ? <BodySkeleton /> : <BodyLoaded />}
    </main>
  );
}
