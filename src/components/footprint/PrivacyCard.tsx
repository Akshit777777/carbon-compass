import { Card, CardContent } from '../ui/Card';

export function PrivacyCard() {
  return (
    <Card className="bg-gray-50 border-gray-100">
      <CardContent className="pt-6">
        <div className="flex flex-col space-y-2 text-center items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 mb-2">
            <svg
              className="h-6 w-6 text-emerald-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <h3 className="text-sm font-semibold text-gray-900">100% Private & Local</h3>
          <p className="text-sm text-gray-600 max-w-sm">
            Everything stays on your device. There is no backend, no account, no external APIs, and no hidden tracking. 
            Your data is strictly yours.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
