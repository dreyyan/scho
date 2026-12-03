type FilterOption<T extends string> = {
  label: string;
  value: T;
};

interface FilterGroupProps<T extends string> {
  options: readonly FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export default function FilterGroup<T extends string>({
  options,
  value,
  onChange,
}: FilterGroupProps<T>) {
  return (
    <div className='flex items-center gap-x-2'>
      {options.map((option) => (
        <button
          key={option.value}
          type='button'
          onClick={() => onChange(option.value)}
          aria-pressed={option.value === value}
          className={`
            rounded-full
            px-4 sm:px-4.5 lg:px-5
            py-1 sm:py-1.5
            ${option.value === value ? 'bg-gray-100 shadow-sm' : 'bg-transparent hover:bg-gray-300'}
            text-xs lg:text-sm
            cursor-pointer
            transition-all duration-200
          `}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
