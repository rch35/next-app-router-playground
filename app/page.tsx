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
          <div key={section.name} className="flex flex-col gap-3 animate-[fadeInUp_0.6s_ease-out_forwards]" style={{ opacity: 0 }}>
            <div className="font-mono text-xs font-semibold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-700 uppercase">
              {section.name}
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {section.items.map((item, index) => {
                return (
                  <Link
                    href={`/${item.slug}`}
                    key={item.name}
                    className="group relative flex flex-col gap-1 overflow-hidden rounded-lg bg-gradient-to-br from-gray-900 to-gray-950 px-5 py-3 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10 hover:from-gray-800 hover:to-gray-900"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative flex items-center justify-between font-medium text-gray-200 transition-colors duration-200 group-hover:text-blue-100">
                      {item.name} <LinkStatus />
                    </div>

                    {item.description ? (
                      <div className="relative line-clamp-3 text-[13px] text-gray-500 transition-colors duration-200 group-hover:text-gray-300">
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
  );
}
