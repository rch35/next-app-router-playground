import db from '#/lib/db';
import { Boundary } from '#/ui/boundary';
import { LinkStatus } from '#/ui/link-status';
import Link from 'next/link';

export default function Page() {
  const demos = db.demo.findMany();
  let cardIndex = 0;

  return (
    <div className="flex flex-col gap-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl gradient-border p-8 lg:p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-transparent to-fuchsia-600/10" />
        <div className="relative z-10">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Next.js App Router</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl leading-relaxed">
            Explore the power of React Server Components, nested layouts, instant loading states, 
            streaming, and component-level data fetching.
          </p>
          <div className="mt-6 flex gap-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 border border-violet-500/30 text-sm text-violet-300">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Interactive Examples
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-500/30 text-sm text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Live Demos
            </div>
          </div>
        </div>
      </div>

      {/* Examples Section */}
      <Boundary
        label="Examples"
        animateRerendering={false}
        kind="solid"
        color="violet"
        className="flex flex-col gap-9"
      >
        {demos.map((section) => {
          return (
            <div key={section.name} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-1 h-6 rounded-full bg-gradient-to-b from-violet-500 to-fuchsia-500" />
                <div className="font-mono text-xs font-semibold tracking-wider text-gray-500 uppercase">
                  {section.name}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {section.items.map((item) => {
                  cardIndex++;
                  const staggerClass = `stagger-${Math.min(cardIndex % 6 + 1, 6)}`;
                  return (
                    <Link
                      href={`/${item.slug}`}
                      key={item.name}
                      className={`group relative flex flex-col gap-2 rounded-xl bg-gray-900/80 px-5 py-4 
                        hover-lift card-glow overflow-hidden
                        border border-gray-800/50 hover:border-violet-500/30
                        opacity-0 animate-[card-enter_0.5s_ease-out_forwards] ${staggerClass}`}
                    >
                      {/* Gradient overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/0 via-transparent to-fuchsia-600/0 
                        group-hover:from-violet-600/5 group-hover:to-fuchsia-600/5 transition-all duration-300" />
                      
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="font-medium text-gray-200 group-hover:text-white transition-colors">
                          {item.name}
                        </span>
                        <div className="flex items-center gap-2">
                          <LinkStatus />
                          <span className="text-gray-600 group-hover:text-violet-400 group-hover:translate-x-1 transition-all duration-300">
                            →
                          </span>
                        </div>
                      </div>

                      {item.description ? (
                        <div className="relative z-10 line-clamp-2 text-[13px] text-gray-500 group-hover:text-gray-300 transition-colors">
                          {item.description}
                        </div>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </Boundary>
    </div>
  );
}
