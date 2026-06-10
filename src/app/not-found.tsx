import { Container } from '../components/layout/Container';
import Link from 'next/link';

export default function NotFound() {
  return (
    <Container className="flex flex-col flex-1 items-center justify-center text-center py-20 space-y-6">
      <h1 className="text-6xl font-extrabold tracking-tight text-emerald-600">404</h1>
      <h2 className="text-2xl font-bold text-gray-900">Page not found</h2>
      <p className="text-gray-600 max-w-md mx-auto">
        We couldn&apos;t find the page you&apos;re looking for. It might have been moved or doesn&apos;t exist.
      </p>
      <Link 
        href="/" 
        className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500"
      >
        Go back home
      </Link>
    </Container>
  );
}
