import clsx from 'clsx';
import React from 'react';

type Color = 'gray' | 'pink' | 'blue' | 'violet' | 'cyan' | 'orange' | 'red';
type Border = 'dashed' | 'solid';
type Size = 'small' | 'medium';

export const Boundary = ({
  children,
  label,
  size = 'medium',
  color = 'gray',
  kind = 'dashed',
  animateRerendering = true,
  corners,
  className,
  pulse = false,
}: {
  children: React.ReactNode;
  label?: string | string[];
  size?: Size;
  color?: Color;
  kind?: Border;
  animateRerendering?: boolean;
  corners?: boolean;
  className?: string;
  pulse?: boolean;
}) => {
  return (
    <div
      className={clsx('relative border backdrop-blur-sm', {
        'border-dashed': kind === 'dashed',
        'border-gray-800 bg-gray-950/50': color === 'gray',
        'border-pink-800 bg-pink-950/30': color === 'pink',
        'border-blue-800 bg-blue-950/30': color === 'blue',
        'border-cyan-800 bg-cyan-950/30': color === 'cyan',
        'border-violet-800 bg-violet-950/30': color === 'violet',
        'border-orange-900 bg-orange-950/30': color === 'orange',
        'border-red-900 bg-red-950/30': color === 'red',
        'animate-[rerender_1s_ease-in-out_1] text-blue-600': animateRerendering,
        'animate-pulse': pulse,
      })}
    >
      {corners && (
        <>
          <svg
            viewBox="0 0 24 24"
            className="absolute top-0 left-0 z-10 size-[24px] -translate-x-[calc(50%+0.5px)] -translate-y-[calc(50%+0.5px)]"
          >
            <path stroke="currentColor" d="M12 6L12 18M6 12L18 12" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="absolute right-0 bottom-0 z-10 size-[24px] translate-x-[calc(50%+0.5px)] translate-y-[calc(50%+0.5px)]"
          >
            <path stroke="currentColor" d="M12 6L12 18M6 12L18 12" />
          </svg>
        </>
      )}

      {label ? (
        <div
          className={clsx('absolute flex -translate-y-1/2 gap-x-1 text-[9px]', {
            'left-3 lg:left-5': size === 'small',
            'left-4 lg:left-9': size === 'medium',
          })}
        >
          {[...(typeof label === 'string' ? [label] : label)].map((label) => (
            <Label
              key={label}
              color={color}
              animateRerendering={animateRerendering}
            >
              {label}
            </Label>
          ))}
        </div>
      ) : null}

      <div
        className={clsx(className, {
          'p-3 lg:p-5': size === 'small',
          'p-4 lg:p-9': size === 'medium',
        })}
      >
        {children}
      </div>
    </div>
  );
};

const Label = ({
  children,
  animateRerendering,
  color,
}: {
  children: React.ReactNode;
  animateRerendering?: boolean;
  color?: Color;
}) => {
  return (
    <div
      className={clsx(
        'px-1.5 font-mono leading-4 font-medium tracking-widest uppercase ring-6 ring-gray-950 shadow-lg transition-all duration-300',
        {
          'bg-gray-800 text-gray-500 hover:bg-gray-700 hover:text-gray-400': color === 'gray',
          'bg-gradient-to-r from-pink-600 to-pink-700 text-pink-200 hover:from-pink-500 hover:to-pink-600': color === 'pink',
          'bg-gradient-to-r from-blue-600 to-blue-700 text-blue-200 hover:from-blue-500 hover:to-blue-600': color === 'blue',
          'bg-gradient-to-r from-cyan-500 to-cyan-600 text-cyan-100 hover:from-cyan-400 hover:to-cyan-500': color === 'cyan',
          'bg-gradient-to-r from-violet-700 to-violet-800 text-violet-200 hover:from-violet-600 hover:to-violet-700': color === 'violet',
          'bg-gradient-to-r from-orange-500 to-orange-600 text-orange-200 hover:from-orange-400 hover:to-orange-500': color === 'orange',
          'bg-gradient-to-r from-red-800 to-red-900 text-red-300 hover:from-red-700 hover:to-red-800': color === 'red',
          'animate-[highlight_1s_ease-in-out_1]': animateRerendering,
        },
      )}
    >
      {children}
    </div>
  );
};
