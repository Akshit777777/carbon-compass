'use client';

import { useRouter } from 'next/navigation';
import { Container } from '../../components/layout/Container';
import { QuickInputForm } from '../../components/footprint/QuickInputForm';

export default function CalculatorPage() {
  const router = useRouter();

  return (
    <Container size="sm" className="py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
          Carbon Calculator
        </h1>
        <p className="mt-2 text-gray-600">
          Fill in the details below. Your data stays on your device.
        </p>
      </div>

      <QuickInputForm onSuccess={() => router.push('/dashboard')} />
    </Container>
  );
}
