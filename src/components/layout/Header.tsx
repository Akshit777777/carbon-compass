import Link from 'next/link';
import { Container } from './Container';

export function Header() {
  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
      <Container size="lg">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 rounded-sm">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold" aria-hidden="true">
              C
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">
              Carbon Compass
            </span>
          </Link>
          <nav aria-label="Main navigation">
            <ul className="flex items-center gap-1 list-none">
              <li>
                <Link
                  href="/calculator"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                  Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  );
}
