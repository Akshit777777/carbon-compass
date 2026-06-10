'use client';

import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { formatKgToTons, formatNumber } from '../../lib/format';
import { useFootprintTracker } from '../../hooks/useFootprintTracker';

export function FootprintSummary() {
  const { latestSnapshot } = useFootprintTracker();

  if (!latestSnapshot) {
    return null;
  }

  const { totalEmissionsKg } = latestSnapshot.results;

  return (
    <Card className="bg-emerald-50 border-emerald-100">
      <CardHeader className="pb-2">
        <CardTitle className="text-emerald-900">Your Annual Footprint</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-start gap-1">
          <div className="text-4xl font-bold tracking-tight text-emerald-900">
            {formatKgToTons(totalEmissionsKg)}
          </div>
          <p className="text-sm text-emerald-800 mt-2">
            This is roughly {formatNumber(totalEmissionsKg)} kg of CO2 equivalent per year. 
            Understanding this number is your first step toward meaningful action.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
