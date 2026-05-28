export default function Logo({ collapsed = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
          <path d="M6 3v12M6 8h4M10 3v12M18 3c-2.5 0-4 1.5-4 4s1.5 4 4 4M18 11v6M15 17h6" />
        </svg>
      </div>
      {!collapsed && (
        <div className="flex flex-col">
          <span className="text-lg font-bold text-white tracking-tight leading-none">DineOS</span>
          <span className="text-[10px] text-gray-400 tracking-widest uppercase">Restaurant</span>
        </div>
      )}
    </div>
  )
}
