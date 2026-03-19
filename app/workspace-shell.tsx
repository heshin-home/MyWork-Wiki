"use client";

import { ReactNode, useEffect, useState } from "react";
import { useNexusStore, WorkspaceCategory } from "@/lib/store";
import { cn } from "@/lib/utils";
import { CommandPalette } from "./command-palette";

interface WorkspaceShellProps {
  children: ReactNode;
}

export function WorkspaceShell({ children }: WorkspaceShellProps) {
  const activeCategory = useNexusStore((s) => s.activeCategory);
  const setCategory = useNexusStore((s) => s.setCategory);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setCommandOpen(false);
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const navItems: { id: WorkspaceCategory; label: string; color: string }[] = [
    { id: "kb", label: "Knowledge Base", color: "bg-white" },
    { id: "todo", label: "Smart To-do", color: "bg-white" },
    { id: "vault", label: "Secure Vault", color: "bg-white" },
  ];

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="app-sidebar-header">
          <div>
            <div className="app-sidebar-title text-white">My Wiki</div>
            <div className="text-xs text-white/80">My Wiki</div>
          </div>
        </div>

        <div className="app-sidebar-section-title">Workspace</div>
        <nav className="app-sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(item.id)}
              className={cn(
                "app-sidebar-nav-item justify-between",
                activeCategory === item.id &&
                  "bg-white text-slate-900 shadow-sm"
              )}
            >
              <span className="flex items-center gap-2">
                <span className={cn("h-1.5 w-1.5 rounded-full", item.color)} />
                <span>{item.label}</span>
              </span>
              {activeCategory === item.id && (
                <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] uppercase tracking-wide text-white">
                  Active
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto px-6 py-4 text-xs text-white/80 border-t border-white/20">
          <div className="flex items-center justify-between mb-1">
            <span>Quick Command</span>
            <span className="kbd">Ctrl</span>
            <span className="mx-0.5 text-slate-500">+</span>
            <span className="kbd">K</span>
          </div>
          <div className="text-[11px] text-white/70">
            Spotlight-style search for docs & tasks.
          </div>
        </div>
      </aside>

      <main className="app-main">
        <header className="app-header">
          <div>
            <div className="app-header-title">
              {activeCategory === "kb" && "Knowledge Base · 단축키 & KB"}
              {activeCategory === "todo" && "Smart To-do · Scheduling"}
              {activeCategory === "vault" && "Secure Vault · 보호된 메모"}
            </div>
            <div className="app-header-meta">
              {activeCategory === "kb" &&
                "Markdown 기반 업무 가이드와 팁을 정리합니다."}
              {activeCategory === "todo" &&
                "마감 기한과 시간 설정이 있는 업무 To-do를 관리합니다."}
              {activeCategory === "vault" &&
                "비밀번호로 잠금 해제되는 민감 정보 전용 공간입니다."}
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="hidden sm:inline">
              {activeCategory === "todo"
                ? "Tip: 오늘 마감인 항목을 먼저 정리해 보세요."
                : activeCategory === "vault"
                ? "Tip: 데모 비밀번호는 'nexus' 입니다."
                : "Tip: Ctrl + K 로 빠르게 검색합니다."}
            </span>
            <span className="h-6 w-px bg-slate-200" />
            <span className="kbd">Dev</span>
          </div>
        </header>

        <div className="app-content">{children}</div>
      </main>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}

