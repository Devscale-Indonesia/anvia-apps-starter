import { useQuery } from "@tanstack/react-query";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { createThreadId, getSessions } from "../service";

export function Sidebar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { data: sessions = [], isLoading } = useQuery({
    queryKey: ["sessions"],
    queryFn: getSessions,
  });

  function handleNewChat() {
    void navigate({ to: "/thread/$id", params: { id: createThreadId() } });
  }

  function handleSelectSession(sessionId: string) {
    if (sessionId === "default") {
      void navigate({ to: "/" });
      return;
    }

    void navigate({ to: "/thread/$id", params: { id: sessionId } });
  }

  return (
    <aside className="hidden w-64 shrink-0 flex-col gap-4 border-r border-[#3d3d3a] bg-[#1f1e1d] p-3 md:flex">
      <button
        type="button"
        onClick={handleNewChat}
        className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#d97757] hover:bg-[#30302e]"
      >
        <span className="text-lg leading-none">+</span> New chat
      </button>
      <div className="min-h-0 flex-1 space-y-1 overflow-y-auto">
        <p className="px-3 text-xs text-[#9a978c]">Recents</p>
        {isLoading && <p className="px-3 py-2 text-xs text-[#9a978c]">Loading...</p>}
        {!isLoading && sessions.length === 0 && (
          <p className="px-3 py-2 text-xs text-[#9a978c]">No sessions yet</p>
        )}
        {sessions.map((session) => {
          const isActive =
            session.sessionId === "default"
              ? pathname === "/"
              : pathname === `/thread/${session.sessionId}`;

          return (
            <button
              key={session.ref}
              type="button"
              onClick={() => handleSelectSession(session.sessionId)}
              className={`w-full truncate rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                isActive ? "bg-[#30302e] text-[#faf9f5]" : "text-[#c8c5bc] hover:bg-[#2a2a28]"
              }`}
              title={session.title}
            >
              {session.title}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
