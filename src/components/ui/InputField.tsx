'use client';

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface InputFieldProps {
  id: string;
  name: string;
  label?: string;
  hideLabel?: boolean;
  type: 'text' | 'email' | 'password' | 'date' | 'datetime-local';
  placeholder?: string;
  'aria-describedby'?: string;
  autoComplete?: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  required: boolean;
  error?: string;
}

export default function InputField({
  id,
  name,
  label,
  hideLabel = false,
  type,
  placeholder,
  'aria-describedby': describedBy,
  autoComplete,
  value,
  onChange,
  required,
  error,
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password';
  const errorId = `${id}-error`;
  const describedByIds = [describedBy, error && errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className='flex flex-col'>
      {label && (
        <span className={hideLabel ? 'sr-only' : 'mb-0.5 sm:mb-1 space-x-0.5 text-sm sm:text-xs'}>
          <label htmlFor={id} className='font-semibold text-gray-700'>
            {label}
          </label>
          <span aria-hidden='true' className='text-red-700'>
            {required && '*'}
          </span>
        </span>
      )}

      <div className='relative bg-white'>
        <input
          id={id}
          name={name}
          type={isPassword && showPassword ? 'text' : type}
          placeholder={placeholder}
          aria-describedby={describedByIds}
          aria-invalid={!!error}
          value={value}
          onChange={onChange}
          required={required}
          autoComplete={autoComplete}
          className='
            px-3 md:px-3.5 py-2 lg:py-2.5 w-full rounded border border-gray-300
            text-base sm:text-sm
            placeholder-gray-300
            transition-colors duration-300
            outline-none
            focus:ring-2 focus:border-green-600 focus:ring-green-700/20
          '
        />

        {isPassword && (
          <button
            type='button'
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            className='
              absolute right-3 top-1/2
              -translate-y-1/2
              h-full
              pl-4 pr-0.5 sm:pr-1
              text-gray-500 hover:text-gray-700
              cursor-pointer
            '
          >
            {showPassword ? <EyeOff className='size-4' /> : <Eye className='size-4' />}
          </button>
        )}
      </div>
      {error && (
        <p id={errorId} role='alert' className='mt-1 text-xs text-red-600'>
          {error}
        </p>
      )}
    </div>
  );
}
