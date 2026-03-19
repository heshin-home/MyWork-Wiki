"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, FileText, CheckSquare, X } from "lucide-react";
import { useNexusStore } from "@/lib/store";
import { cn } from "@/lib/utils";

type CommandItem =
  | {
      id: string;
      type: "kb";
      title: string;
      targetId: string;
    }
  | {
    id: string;
    type: "todo";
    title: string;
    targetId: string;
  };

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const todos = useNexusStore((s) => s.todos);
  const setCategory = useNexusStore((s) => s.setCategory);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items: CommandItem[] = useMemo(() => {
    const kbItems: CommandItem[] = [
      {
        id: "kb-shortcuts",
        type: "kb",
        title: "단축키 모음 (Keyboard Shortcuts)",
        targetId: "kb-shortcuts",
      },
    ];

    const todoItems: CommandItem[] = todos.map((t) => ({
      id: `todo-${t.id}`,
      type: "todo",
      title: t.title,
      targetId: `todo-${t.id}`,
    }));

    return [...kbItems, ...todoItems];
  }, [todos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => item.title.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  if (!open) return null;

  const handleSelect = (item: CommandItem) => {
    if (item.type === "todo") {
      setCategory("todo");
    } else if (item.type === "kb") {
      setCategory("kb");
    }

    // 살짝 딜레이를 주어 카테고리 전환 후 스크롤
    setTimeout(() => {
      const el = document.getElementById(item.targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);

    onClose();
  };

  return (
    <div className="fixed inset-0 z-40 flex items-start justify-center bg-black/40 pt-24">
      <div className="w-full max-w-xl rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200 overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-200">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/15">
            <Search className="h-4 w-4 text-primary" />
          </div>
          <input
            ref={inputRef}
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
            placeholder="위키 문서와 To-do 제목을 검색합니다..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl hover:bg-slate-100 text-slate-500"
          >
            <X className="h-3 w-3" />
          </button>
        </div>

        <div className="bg-white px-2 py-2 max-h-80 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="px-3 py-4 text-xs text-slate-500">
              검색 결과가 없습니다. 다른 키워드로 다시 시도해 보세요.
            </div>
          ) : (
            <ul className="space-y-0.5">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item)}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs hover:bg-slate-50 transition-colors text-slate-900"
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-xl border text-[11px]",
                        item.type === "kb"
                          ? "border-primary/30 bg-primary/10 text-primary"
                          : "border-primary/30 bg-primary/10 text-primary"
                      )}
                    >
                      {item.type === "kb" ? (
                        <FileText className="h-3 w-3" />
                      ) : (
                        <CheckSquare className="h-3 w-3" />
                      )}
                    </span>
                    <span className="flex-1 text-left truncate">
                      {item.title}
                    </span>
                    <span className="text-[10px] uppercase tracking-wide text-slate-400">
                      {item.type === "kb" ? "Doc" : "To-do"}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2 bg-white text-[10px] text-slate-500 border-t border-slate-200">
          <span>Ctrl + K 로 언제든지 열 수 있습니다.</span>
          <span className="flex items-center gap-1">
            <span className="kbd">
              Esc
            </span>
            <span>닫기</span>
          </span>
        </div>
      </div>
    </div>
  );
}

