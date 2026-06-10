'use client';

import { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { generateRecommendations } from '../../lib/recommendations';
import { useFootprintTracker } from '../../hooks/useFootprintTracker';
import { Badge } from '../ui/Badge';
import { formatCategoryLabel } from '../../lib/format';

export function WeeklyPlan() {
  const { latestSnapshot } = useFootprintTracker();

  const recommendations = useMemo(() => {
    if (!latestSnapshot) return [];
    return generateRecommendations(latestSnapshot.inputs);
  }, [latestSnapshot]);

  if (!latestSnapshot || recommendations.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Weekly Action Plan</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendations.map((rec) => (
            <div key={rec.id} className="rounded-lg border border-gray-200 p-4 transition-colors hover:bg-gray-50">
              <div className="flex items-start justify-between gap-4 mb-2">
                <h4 className="font-semibold text-gray-900">{rec.title}</h4>
                <Badge variant={rec.category === 'general' ? 'default' : 'success'}>
                  {formatCategoryLabel(rec.category)}
                </Badge>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {rec.description}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
