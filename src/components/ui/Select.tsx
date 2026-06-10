import { SelectHTMLAttributes, forwardRef, useId } from 'react';
import { cx, a11yDescribedBy } from '../../lib/accessibility';

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  error?: string | undefined;
  hint?: string | undefined;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, options, error, hint, id: externalId, ...props }, ref) => {
    const internalId = useId();
    const id = externalId || internalId;
    const errorId = error ? `${id}-error` : undefined;
    const hintId = hint ? `${id}-hint` : undefined;

    return (
      <div className="flex flex-col space-y-1 w-full">
        <label htmlFor={id} className="text-sm font-medium text-gray-900">
          {label}
        </label>
        <select
          id={id}
          ref={ref}
          className={cx(
            'flex h-10 w-full rounded-md border bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-50',
            error ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300',
            className
          )}
          {...a11yDescribedBy(errorId, hintId)}
          aria-invalid={!!error}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {hint && !error && (
          <p id={hintId} className="text-sm text-gray-500">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} className="text-sm font-medium text-red-500" role="alert" aria-live="polite">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Select.displayName = 'Select';
