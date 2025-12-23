import clsx from 'clsx';
import React from 'react';

type Color = 'gray' | 'pink' | 'blue' | 'violet' | 'cyan' | 'orange' | 'red';
type Border = 'dashed' | 'solid' | 'gradient';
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
  glow = false,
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
  glow?: boolean;
}) => {
  const isGradient = kind === 'gradient';
  
  return (
    <div
      className={clsx('relative rounded-xl overflow-hidden', {
        'border': !isGradient,
        'gradient-border': isGradient,
        'border-dashed': kind === 'dashed',
        'border-gray-800': color === 'gray' && !isGradient,
        'border-pink-800': color === 'pink' && !isGradient,
        'border-blue-800': color === 'blue' && !isGradient,
        'border-cyan-800': color === 'cyan' && !isGradient,
        'border-violet-800/50': color === 'violet' && !isGradient,
        'border-orange-900': color === 'orange' && !isGradient,
        'border-red-900': color === 'red' && !isGradient,
        'animate-[rerender_1s_ease-in-out_1] text-blue-600': animateRerendering,
        'animate-pulse': pulse,
      })}
    >
      {/* Glow effect */}
      {glow && (
        <div className={clsx(
          'absolute -inset-1 rounded-xl opacity-30 blur-xl -z-10',
          {
            'bg-gray-500': color === 'gray',
            'bg-pink-500': color === 'pink',
            'bg-blue-500': color === 'blue',
            'bg-cyan-500': color === 'cyan',
            'bg-violet-500': color === 'violet',
            'bg-orange-500': color === 'orange',
            'bg-red-500': color === 'red',
          }
        )} />
      )}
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
        'px-2 py-0.5 font-mono text-[10px] leading-4 font-semibold tracking-widest uppercase rounded-full ring-4 ring-gray-950',
        {
          'bg-gray-800 text-gray-400': color === 'gray',
          'bg-gradient-to-r from-pink-600 to-rose-600 text-pink-100': color === 'pink',
          'bg-gradient-to-r from-blue-600 to-indigo-600 text-blue-100': color === 'blue',
          'bg-gradient-to-r from-cyan-500 to-teal-500 text-cyan-100': color === 'cyan',
          'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-violet-100': color === 'violet',
          'bg-gradient-to-r from-orange-500 to-amber-500 text-orange-100': color === 'orange',
          'bg-gradient-to-r from-red-600 to-rose-600 text-red-100': color === 'red',
          'animate-[highlight_1s_ease-in-out_1]': animateRerendering,
        },
      )}
    >
      {children}
    </div>
  );
};
