import { cn } from '@/lib/utils';
import { type ReactNode, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';

type BaseFieldProps = {
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
};

export function FormField({ label, error, required, children }: BaseFieldProps) {
  return (
    <div>
      <label className="block mb-1.5 text-[13px] font-medium text-gray-700 leading-5">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500 leading-4">{error}</p>}
    </div>
  );
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean };

export function FormInput({ hasError, className, ...props }: InputProps) {
  return (
    <input
      {...props}
      className={cn(
        'w-full border rounded-md px-3 py-2.5 text-sm text-gray-900 bg-white outline-none transition-colors duration-150 font-[inherit] leading-[22px]',
        hasError
          ? 'border-red-400 focus:border-red-500'
          : 'border-gray-300 focus:border-primary-500',
        className
      )}
    />
  );
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { hasError?: boolean };

export function FormTextarea({ hasError, className, ...props }: TextareaProps) {
  return (
    <textarea
      {...props}
      className={cn(
        'w-full border rounded-md px-3 py-2.5 text-sm text-gray-900 bg-white outline-none transition-colors duration-150 resize-y font-[inherit] leading-[22px] min-h-[100px]',
        hasError
          ? 'border-red-400 focus:border-red-500'
          : 'border-gray-300 focus:border-primary-500',
        className
      )}
    />
  );
}
