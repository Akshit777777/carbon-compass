'use client';

import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { formatCategoryLabel, formatKgToTons } from '../../lib/format';
import { useFootprintTracker } from '../../hooks/useFootprintTracker';

export function ImpactRankList() {
  const { latestSnapshot } = useFootprintTracker();

  if (!latestSnapshot) {
    return null;
  }

  const { breakdown, topDrivers } = latestSnapshot.results;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Emission Drivers</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {topDrivers.map((driverKey, index) => {
            const emissions = breakdown[driverKey as keyof typeof breakdown];
            if (emissions === 0) return null; // Don't show if zero
            return (
              <li key={driverKey} className="flex items-center justify-between border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-medium text-emerald-800">
                    {index + 1}
                  </span>
                  <span className="font-medium text-gray-900">
                    {formatCategoryLabel(driverKey)}
                  </span>
                </div>
                <span className="font-semibold text-gray-700">
                  {formatKgToTons(emissions)}
                </span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
