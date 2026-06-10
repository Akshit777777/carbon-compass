# Carbon Compass

Carbon Compass is a simple, private, offline-first carbon footprint tracker. It helps individuals understand their carbon footprint quickly, identify top emission drivers, and get a personalized weekly action plan.

## Features
- **100% Private & Local**: No backend, no database, no external APIs. Everything is stored securely in your browser's `localStorage`.
- **Fast & Beginner Friendly**: Simplified inputs focusing on key drivers: transport, home electricity, gas, diet, and waste.
- **Actionable Insights**: Gives you realistic, impactful, and personalized recommendations to reduce your footprint without generic advice.
- **Accessible & Responsive**: Keyboard navigable, high contrast, screen-reader friendly, and looks great on mobile.

## Project Structure
- `src/schemas/`: Zod schemas for input validation and strict storage parsing.
- `src/lib/`: Core deterministic logic: `calculations.ts`, `recommendations.ts`, `storage.ts`, and `validation.ts`.
- `src/hooks/`: Hooks connecting React to our local storage and logic.
- `src/components/`: Reusable Tailwind components and footprint-specific UI.
- `src/app/`: Next.js App Router routing.

## Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Testing

- **Unit & Integration**: `npm run test` (Powered by Vitest & React Testing Library)
- **E2E**: `npx playwright test`
- **Linting**: `npm run lint`

## Privacy Model
See `SECURITY.md` for our strict approach to browser security and local storage safety.
