'use client';

import { useState } from 'react';
import { Container } from '../../components/layout/Container';
import { QuickInputForm } from '../../components/footprint/QuickInputForm';
import { FootprintSummary } from '../../components/footprint/FootprintSummary';
import { ImpactRankList } from '../../components/footprint/ImpactRankList';
import { WeeklyPlan } from '../../components/footprint/WeeklyPlan';
import { LocalHistory } from '../../components/footprint/LocalHistory';
import { PrivacyCard } from '../../components/footprint/PrivacyCard';
import { useFootprintTracker } from '../../hooks/useFootprintTracker';
import Link from 'next/link';

// ── Fallback state: show the calculator inline when there is no stored result ──
function DashboardFallback({ onSubmitted }: { onSubmitted: () => void }) {
  return (
    <Container size="sm" className="py-12">
      <div className="mb-8">
        <p className="text-sm font-medium text-emerald-700 mb-1">Dashboard</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
          No results yet
        </h1>
        <p className="mt-2 text-gray-600">
          Complete the calculator below to see your dashboard.
        </p>
      </div>
      <QuickInputForm onSuccess={onSubmitted} />
    </Container>
  );
}

// ── Main dashboard when there is valid stored data ──
function DashboardResults() {
  return (
    <Container size="lg" className="py-12">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-emerald-700 mb-1">Dashboard</p>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
            Your Carbon Footprint
          </h1>
          <p className="mt-1 text-gray-600">Here&apos;s a breakdown of your annual impact.</p>
        </div>
        <Link
          href="/calculator"
          className="self-start sm:self-auto inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          Recalculate
        </Link>
      </div>

      {/* Primary row: summary + drivers */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-6">
          <FootprintSummary />
          <LocalHistory />
          <PrivacyCard />
        </div>
        <div className="lg:col-span-3 space-y-6">
          <ImpactRankList />
          <WeeklyPlan />
        </div>
      </div>
    </Container>
  );
}

export default function DashboardPage() {
  const { isReady, latestSnapshot } = useFootprintTracker();
  // Local flag: true once the user has just submitted the fallback form.
  // This forces an immediate swap to the results view without a route change.
  const [justSubmitted, setJustSubmitted] = useState(false);

  // While the hook is hydrating, show nothing to avoid layout flicker.
  if (!isReady) {
    return (
      <Container size="md" className="py-12">
        <div className="h-64 flex items-center justify-center">
          <span className="text-gray-400 text-sm" aria-live="polite">Loading…</span>
        </div>
      </Container>
    );
  }

  // No stored result and form not yet submitted → show inline calculator.
  if (!latestSnapshot && !justSubmitted) {
    return <DashboardFallback onSubmitted={() => setJustSubmitted(true)} />;
  }

  return <DashboardResults />;
}
