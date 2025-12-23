import db from '#/lib/db';
import { Boundary } from '#/ui/boundary';
import { LinkStatus } from '#/ui/link-status';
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
      {demos.map((section) => {
        return (
          <div key={section.name} className="flex flex-col gap-3">
            <div className="font-mono text-xs font-semibold tracking-wider text-gray-700 uppercase animate-fade-in">
              {section.name}
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {section.items.map((item) => {
                return (
                  <Link
                    href={`/${item.slug}`}
                    key={item.name}
                    className="group relative flex flex-col gap-1 overflow-hidden rounded-xl bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 px-5 py-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/10"
                  >
                    {/* Animated gradient border */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-pink-500/0 opacity-0 transition-opacity duration-300 group-hover:from-blue-500/20 group-hover:via-purple-500/20 group-hover:to-pink-500/20 group-hover:opacity-100" />
                    
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 -translate-x-full rounded-xl bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                    
                    {/* Content */}
                    <div className="relative z-10 flex items-center justify-between font-medium text-gray-200 transition-colors duration-300 group-hover:text-white">
                      <span className="flex items-center gap-2">
                        <span className="inline-block size-1.5 rounded-full bg-blue-500 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:shadow-lg group-hover:shadow-blue-500/50" />
                        {item.name}
                      </span>
                      <LinkStatus />
                    </div>

                    {item.description ? (
                      <div className="relative z-10 line-clamp-3 text-[13px] text-gray-500 transition-colors duration-300 group-hover:text-gray-300">
                        {item.description}
                      </div>
                    ) : null}
                    
                    {/* Bottom accent line */}
                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-500 group-hover:w-full" />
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
