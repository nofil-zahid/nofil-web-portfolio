import { TECHNICAL_TOOLKIT } from '@/constants/expertise';

export default function TechnicalInventory() {
  return (
    <>
      <div className="mb-8 border-t border-white/10 pt-12">
        <h3 className="mb-2 text-2xl font-bold tracking-tight text-white md:text-3xl">Technical Inventory</h3>
        <p className="font-mono text-xs text-gray-400 md:text-sm">
          A structured breakdown of technologies applied across enterprise software environments and development
          workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {Object.entries(TECHNICAL_TOOLKIT).map(([category, items]) => (
          <div
            key={category}
            className="bg-background-secondary/30 rounded-xl border border-white/5 p-5 backdrop-blur-sm"
          >
            <h4 className="text-accent mb-4 border-b border-white/5 pb-2 font-mono text-xs font-bold tracking-wider uppercase">
              {category}
            </h4>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <div
                  key={item.name}
                  className="bg-background-primary flex items-center gap-1.5 rounded-md border border-white/10 px-2.5 py-1 font-mono text-xs text-gray-300"
                >
                  <span>{item.name}</span>
                  {item.category === 'production' ? (
                    <span
                      role="img"
                      title="Used in commercial software projects"
                      className="bg-accent h-1.5 w-1.5 rounded-full"
                      aria-label="Commercial experience indicator"
                    />
                  ) : (
                    <span
                      role="img"
                      title="Used in projects & hands-on exploration"
                      className="h-1.5 w-1.5 rounded-full bg-yellow-400"
                      aria-label="Active development indicator"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-end gap-4 font-mono text-xs text-gray-400">
        <div className="flex items-center gap-1.5">
          <span className="bg-accent h-2 w-2 rounded-full" aria-hidden="true" />
          <span>Commercial Production</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-yellow-400" aria-hidden="true" />
          <span>Projects & Exploration</span>
        </div>
      </div>
    </>
  );
}
