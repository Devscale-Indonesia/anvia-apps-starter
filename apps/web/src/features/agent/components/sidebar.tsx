export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col gap-4 border-r border-[#3d3d3a] bg-[#1f1e1d] p-3 md:flex">
      <button
        type="button"
        className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#d97757] hover:bg-[#30302e]"
      >
        <span className="text-lg leading-none">+</span> New chat
      </button>
      <div className="space-y-1">
        <p className="px-3 text-xs text-[#9a978c]">Recents</p>
        <button
          type="button"
          className="w-full truncate rounded-lg bg-[#30302e] px-3 py-2 text-left text-sm"
        >
          default
        </button>
      </div>
    </aside>
  );
}
