'use client';

import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { useFootprintTracker } from '../../hooks/useFootprintTracker';
import { formatKgToTons } from '../../lib/format';

export function LocalHistory() {
  const { history, clearHistory } = useFootprintTracker();

  if (history.length <= 1) {
    // Hide if no real history yet (0 or 1 item means no previous comparisons)
    return null;
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle>History</CardTitle>
        <Button variant="outline" className="px-3 py-1 text-xs h-8" onClick={clearHistory}>
          Clear Data
        </Button>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {history.map((snapshot) => (
            <li key={snapshot.id} className="flex items-center justify-between text-sm">
              <span className="text-gray-600">
                {new Date(snapshot.createdAt).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </span>
              <span className="font-medium text-gray-900">
                {formatKgToTons(snapshot.results.totalEmissionsKg)}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
