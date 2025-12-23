import db from '#/lib/db';
import { Boundary } from '#/ui/boundary';
import { LinkStatus } from '#/ui/link-status';
import { SparklesIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

export default function Page() {
  const demos = db.demo.findMany();
  return (
    <Boundary
      label="Examples"
      animateRerendering={false}
      kind="solid"
      className="flex flex-col gap-9"
    >
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 p-8 backdrop-blur-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 animate-gradient"></div>
        <div className="relative z-10 flex items-center gap-3">
          <SparklesIcon className="size-8 text-blue-400 animate-float" />
          <div>
            <h1 className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-3xl font-bold text-transparent">
              Next.js Playground
            </h1>
            <p className="mt-1 text-sm text-gray-400">
              Explore cutting-edge features with interactive demos
            </p>
          </div>
        </div>
      </div>

      {demos.map((section, sectionIndex) => {
        return (
          <div key={section.name} className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
              <div className="font-mono text-xs font-semibold tracking-wider text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text uppercase">
                {section.name}
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {section.items.map((item, itemIndex) => {
                const delay = itemIndex * 100;
                return (
                  <Link
                    href={`/${item.slug}`}
                    key={item.name}
                    className="group relative flex flex-col gap-1 overflow-hidden rounded-xl border border-gray-800 bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 px-5 py-4 transition-all duration-300 hover:scale-[1.02] hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/20 animate-slide-in-up"
                    style={{ animationDelay: `${delay}ms` }}
                  >
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 via-purple-600/0 to-pink-600/0 opacity-0 transition-opacity duration-300 group-hover:opacity-10"></div>
                    
                    {/* Animated border glow */}
                    <div className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-border-glow"></div>
                    
                    <div className="relative z-10 flex items-center justify-between font-medium text-gray-200 transition-colors duration-300 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text">
                      <span className="flex items-center gap-2">
                        {item.name}
                      </span>
                      <LinkStatus />
                    </div>

                    {item.description ? (
                      <div className="relative z-10 line-clamp-3 text-[13px] text-gray-500 transition-colors duration-300 group-hover:text-gray-300">
                        {item.description}
                      </div>
                    ) : null}

                    {/* Corner accent */}
                    <div className="absolute top-0 right-0 size-20 translate-x-10 -translate-y-10 rounded-full bg-blue-500/20 blur-2xl transition-all duration-300 group-hover:translate-x-5 group-hover:-translate-y-5 group-hover:bg-blue-500/30"></div>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </Boundary>
  );
}
