import { Container } from './Container';

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 py-8 mt-12">
      <Container>
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <p className="text-sm text-gray-500">
            Carbon Compass runs entirely on your device. No data is sent to any server.
          </p>
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Carbon Compass. Open Source.
          </p>
        </div>
      </Container>
    </footer>
  );
}
