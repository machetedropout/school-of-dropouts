// Reusable checkbox component

import { InputHTMLAttributes, forwardRef } from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({
  label,
  error,
  helperText,
  className = '',
  checked,
  ...props
}, ref) => {
  return (
    <div className="space-y-1">
      <div className="flex items-start">
        <div className="relative flex items-center">
          <input
            ref={ref}
            type="checkbox"
            checked={checked}
            className="sr-only"
            {...props}
          />
          <div className={`
            w-5 h-5 border-2 rounded flex items-center justify-center cursor-pointer transition-colors
            ${checked 
              ? 'bg-sod-red border-sod-red text-white' 
              : 'border-gray-300 hover:border-gray-400'
            }
            ${error ? 'border-red-500' : ''}
            ${className}
          `}>
            {checked && <Check className="w-3 h-3" />}
          </div>
        </div>
        {label && (
          <label className="ml-3 text-sm text-gray-700 cursor-pointer">
            {label}
          </label>
        )}
      </div>
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
      {helperText && !error && (
        <p className="text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
});

Checkbox.displayName = 'Checkbox';

export default Checkbox;