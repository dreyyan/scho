interface ProgressBarProps {
  percent: number;
}

export default function ProgressBar({ percent }: ProgressBarProps) {
  return (
    <div
      role='progressbar'
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className='w-full h-2 lg:h-3 bg-gray-400 rounded-full'
    >
      <div
        style={{ width: `${percent}%` }}
        className='bg-linear-to-r h-full rounded-full from-green-600 to-green-700'
      ></div>
    </div>
  );
}
