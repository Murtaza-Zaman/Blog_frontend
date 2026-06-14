export default function BlogSidebar({ stats, meta, toc, className = "" }) {
  return (
    <aside className={`flex flex-col gap-6 ${className}`}>

      {/* ── STATS ── */}
      <div className="flex items-center gap-[10px]">
        {stats.map((stat, index) => (
          <span
            key={index}
            className="flex items-center gap-[5px] bg-[#1a1a1a] border border-[#2a2a2a] rounded-full px-3 py-[5px] text-[0.8rem] text-[#888]"
          >
            <span
              className="text-[13px]"
              style={{ color: stat.iconColor || "inherit" }}
            >
              {stat.icon}
            </span>
            {stat.value}
          </span>
        ))}
      </div>

      {/* ── META ── */}
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-[10px] p-[18px] grid grid-cols-2 gap-y-[18px] gap-x-3">
        {meta.map((item, index) => (
          <div key={index}>
            <p className="text-[0.72rem] text-[#888] mb-[3px]">{item.label}</p>
            <p className="text-[0.875rem] font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </div>

      {/* ── TOC ── */}
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-[10px] p-[18px]">
        <p className="text-[0.8rem] font-semibold text-[#888] uppercase tracking-[0.06em] mb-[14px]">
          Table of Contents
        </p>
        <ul className="list-disc pl-[18px] flex flex-col gap-[7px]">
          {toc.map((item, index) => (
            <li key={index}>
              <a
                href={item.anchor}
                className="text-[0.82rem] text-[#aaa] transition-colors duration-150 hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

    </aside>
  );
}