import Link from 'next/link';
import { Container } from '../components/layout/Container';

export default function Home() {
  return (
    <Container size="md" className="flex flex-col items-center justify-center flex-1 py-20 text-center gap-10">
      {/* Hero */}
      <div className="space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-100 px-4 py-1.5 text-sm font-medium text-emerald-700">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          100% Private · No account needed
        </div>

        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
          Know Your{' '}
          <span className="text-emerald-600">Carbon Footprint</span>
        </h1>

        <p className="max-w-xl mx-auto text-lg leading-relaxed text-gray-600">
          Answer a few quick questions about your daily habits and instantly see your estimated annual carbon footprint — and the three biggest changes you can make.
        </p>
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
        <Link
          href="/calculator"
          id="cta-start-calculator"
          className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-base font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          Start Calculator
          <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
        <Link
          href="/dashboard"
          id="cta-view-dashboard"
          className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-base font-semibold border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          View Dashboard
        </Link>
      </div>

      {/* Feature strip */}
      <dl className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm w-full">
        {[
          { term: 'Fast', detail: 'Takes about 2 minutes to complete.' },
          { term: 'Private', detail: 'Nothing leaves your device. Ever.' },
          { term: 'Actionable', detail: 'Get a real weekly plan to reduce your impact.' },
        ].map(({ term, detail }) => (
          <div key={term} className="rounded-xl border border-gray-200 bg-white p-5 text-left shadow-sm">
            <dt className="font-semibold text-gray-900">{term}</dt>
            <dd className="mt-1 text-gray-500">{detail}</dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}
