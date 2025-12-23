'use client';

import { type Demo, type DemoCategory } from '#/lib/db';
import { LinkStatus } from '#/ui/link-status';
import { NextLogoDark } from '#/ui/logo-next';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';
import clsx from 'clsx';
import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import { Suspense, useState } from 'react';

export function GlobalNav({ items }: { items: DemoCategory[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <>
      <div className="flex h-14 items-center px-4 py-4 lg:h-auto">
        <Link
          href="/"
          className="group flex w-full items-center gap-x-2.5"
          onClick={close}
        >
          <div className="relative size-9 rounded-full border-2 border-gray-800 transition-all duration-300 group-hover:border-blue-500 group-hover:shadow-lg group-hover:shadow-blue-500/50 group-hover:scale-110">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
            <NextLogoDark />
          </div>

          <h3 className="text-lg font-medium text-gray-200 transition-all duration-300 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text">
            Playground
          </h3>
        </Link>
      </div>
      <button
        type="button"
        className="group absolute top-0 right-0 flex h-14 items-center gap-x-2 px-4 lg:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="font-medium text-gray-100 group-hover:text-gray-400">
          Menu
        </div>
        {isOpen ? (
          <XMarkIcon className="block w-6 text-gray-400" />
        ) : (
          <Bars3Icon className="block w-6 text-gray-400" />
        )}
      </button>

      <div
        className={clsx('overflow-y-auto lg:static lg:block', {
          'fixed inset-x-0 top-14 bottom-0 mt-px bg-black': isOpen,
          hidden: !isOpen,
        })}
      >
        <nav className="space-y-6 px-2 pt-5 pb-24">
          {items.map((section) => {
            return (
              <div key={section.name}>
                <div className="mb-2 px-3 font-mono text-xs font-semibold tracking-wide text-gray-600 uppercase">
                  <div>{section.name}</div>
                </div>

                <div className="flex flex-col gap-1">
                  {section.items.map((item) => (
                    // `useSelectedLayoutSegment` suspends, so we place
                    // a Suspense boundary as deep as possible to allow
                    // the route's fallback shell to include these elements
                    <Suspense
                      key={item.slug}
                      fallback={<NavItem item={item} close={close} />}
                    >
                      <DynamicNavItem item={item} close={close} />
                    </Suspense>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>
      </div>
    </>
  );
}

function DynamicNavItem({
  item,
  close,
}: {
  item: Demo;
  close: () => false | void;
}) {
  const segment = useSelectedLayoutSegment();
  const isActive = item.slug === segment;

  return <NavItem item={item} close={close} isActive={isActive} />;
}

function NavItem({
  item,
  close,
  isActive,
}: {
  item: Demo;
  close: () => false | void;
  isActive?: boolean;
}) {
  return (
    <Link
      onClick={close}
      href={`/${item.slug}`}
      className={clsx(
        'group relative flex justify-between overflow-hidden rounded-md px-3 py-2 text-sm font-medium transition-all duration-300',
        {
          'text-gray-400 hover:bg-gray-800 hover:text-gray-300 hover:scale-[1.02] hover:shadow-md hover:shadow-blue-500/10': !isActive,
          'bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 shadow-lg shadow-blue-500/20': isActive,
        },
      )}
    >
      {/* Active indicator */}
      {isActive && (
        <div className="absolute inset-0 border-l-2 border-blue-500 animate-border-glow"></div>
      )}
      
      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-purple-600/0 opacity-0 transition-opacity duration-300 group-hover:opacity-10"></div>
      
      <span className="relative z-10">{item.nav_title || item.name}</span>
      <span className="relative z-10">
        <LinkStatus />
      </span>
    </Link>
  );
}
