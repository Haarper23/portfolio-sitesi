import { devlog, type DevLogEntry } from '@/lib/data/devlog';

export default function DevLog() {
  return (
    <section id="devlog" className="max-w-6xl mx-auto px-6 py-24">
      <div className="rounded-2xl bg-[#16161f] border border-[rgba(245,240,232,0.08)] font-mono">
        {/* Terminal top bar */}
        <div className="flex items-center px-4 py-2 border-b border-[rgba(245,240,232,0.08)]">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-[rgba(245,240,232,0.15)]"></div>
            <div className="w-3 h-3 rounded-full bg-[rgba(245,240,232,0.15)]"></div>
            <div className="w-3 h-3 rounded-full bg-[rgba(245,240,232,0.15)]"></div>
          </div>
          <div className="ml-4 text-[12px] md:text-[13px] flex items-center">
            <span className="text-[rgba(245,240,232,0.45)]">~/logs $</span>
            <span className="text-parchment ml-1">ls --sort=time</span>
          </div>
        </div>

        {/* Entries */}
        <div className="divide-y divide-[rgba(245,240,232,0.06)]">
          {devlog.map((entry: DevLogEntry) => (
            <div 
              key={entry.id}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center px-4 py-3 hover:bg-[rgba(245,240,232,0.03)] text-[12px] md:text-[13px] gap-x-4"
            >
              <span className="text-[rgba(245,240,232,0.40)]">{entry.date}</span>
              <div className="flex flex-col md:flex-row md:items-center md:gap-2 truncate">
                <span className="text-[#9CCDFC]">[{entry.tag}]</span>
                <span className="text-parchment truncate">{entry.title}</span>
              </div>
              <span className="text-[rgba(245,240,232,0.40)] text-right">{entry.readTime}</span>
            </div>
          ))}
        </div>

        {/* Cursor */}
        <div className="flex items-center px-4 py-1 text-[12px] md:text-[13px]">
          <span className="text-[rgba(245,240,232,0.45)]">~/logs $</span>
          <span className="ml-1 text-parchment animate-pulse">_</span>
        </div>
      </div>
    </section>
  );
}
