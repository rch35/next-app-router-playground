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
        'rounded-md px-3 py-1 text-sm font-semibold hover:cursor-pointer transition-all duration-300',
        {
          'bg-gray-700 text-gray-100 hover:bg-gray-500 hover:text-white hover:shadow-lg hover:shadow-gray-500/50 hover:scale-105':
            kind === 'default',
          'bg-red-700 text-red-50 hover:bg-red-600 hover:text-white hover:shadow-lg hover:shadow-red-500/50 hover:scale-105':
            kind === 'error',
        },
      )}
      {...props}
    />
  );
}
