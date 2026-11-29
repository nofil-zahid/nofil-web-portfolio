import { TECHNICAL_TOOLKIT } from '@/constants/expertise';
import { TechBadge } from '../../element/TechBadge';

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
                <TechBadge key={item.name} name={item.name} icon={item.icon} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
