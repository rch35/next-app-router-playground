import clsx from 'clsx';

export default function Button({
  kind = 'default',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  kind?: 'default' | 'error';
}) {
  return (
    <button
      className={clsx(
        'rounded-md px-3 py-1 text-sm font-semibold hover:cursor-pointer transition-all duration-200 active:scale-95',
        {
          'bg-gradient-to-r from-gray-700 to-gray-800 text-gray-100 hover:from-gray-600 hover:to-gray-700 hover:shadow-lg hover:shadow-gray-500/20 hover:text-white':
            kind === 'default',
          'bg-gradient-to-r from-red-700 to-red-800 text-red-50 hover:from-red-600 hover:to-red-700 hover:shadow-lg hover:shadow-red-500/30 hover:text-white':
            kind === 'error',
        },
      )}
      {...props}
    />
  );
}
