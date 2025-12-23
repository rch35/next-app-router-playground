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
      {/* Gradient accent line at top */}
      <div className="h-1 w-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500" />
      
      <div className="flex h-14 items-center px-4 py-4 lg:h-auto">
        <Link
          href="/"
          className="group flex w-full items-center gap-x-3"
          onClick={close}
        >
          <div className="relative size-10 rounded-full border-2 border-gray-800 group-hover:border-violet-500/50 transition-colors duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <NextLogoDark />
          </div>

          <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-gray-100 group-hover:text-white transition-colors">
              Playground
            </h3>
            <span className="text-[10px] font-mono text-gray-600 group-hover:text-violet-400 transition-colors">
              Next.js App Router
            </span>
          </div>
        </Link>
      </div>
      <button
        type="button"
        className="group absolute top-1 right-0 flex h-14 items-center gap-x-2 px-4 lg:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="font-medium text-gray-100 group-hover:text-violet-400 transition-colors">
          Menu
        </div>
        {isOpen ? (
          <XMarkIcon className="block w-6 text-violet-400" />
        ) : (
          <Bars3Icon className="block w-6 text-gray-400 group-hover:text-violet-400 transition-colors" />
        )}
      </button>

      <div
        className={clsx('overflow-y-auto lg:static lg:block', {
          'fixed inset-x-0 top-14 bottom-0 mt-px bg-black/95 backdrop-blur-sm': isOpen,
          hidden: !isOpen,
        })}
      >
        <nav className="space-y-6 px-2 pt-5 pb-24">
          {items.map((section) => {
            return (
              <div key={section.name}>
                <div className="mb-3 px-3 flex items-center gap-2">
                  <div className="w-1 h-4 rounded-full bg-gradient-to-b from-violet-500 to-fuchsia-500" />
                  <div className="font-mono text-[10px] font-semibold tracking-wider text-gray-500 uppercase">
                    {section.name}
                  </div>
                </div>

                <div className="flex flex-col gap-0.5">
                  {section.items.map((item) => (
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
        'group relative flex justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
        {
          'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50': !isActive,
          'text-white bg-gradient-to-r from-violet-600/20 to-fuchsia-600/10 nav-active-indicator': isActive,
        },
      )}
    >
      <span className={clsx(
        'transition-transform duration-200',
        { 'group-hover:translate-x-1': !isActive }
      )}>
        {item.nav_title || item.name}
      </span>
      <LinkStatus />
    </Link>
  );
}
