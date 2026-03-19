 "use client";

import { useMemo, useState } from "react";
import { useNexusStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const activeCategory = useNexusStore((s) => s.activeCategory);

  if (activeCategory === "todo") {
    return <TodoWorkspace />;
  }

  if (activeCategory === "vault") {
    return <VaultWorkspace />;
  }

  return <KnowledgeBaseWorkspace />;
}

function KnowledgeBaseWorkspace() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <section className="app-card lg:col-span-2 p-6">
        <h1
          id="kb-shortcuts"
          className="text-xl font-semibold text-slate-900 mb-2"
        >
          Knowledge Base · 단축키 & KB
        </h1>
        <p className="text-sm text-slate-600 mb-4">
          자주 사용하는 업무 가이드와 단축키를 Markdown 형태로 정리하는 공간입니다.
          향후 별도 위키 문서 구조로 확장될 영역입니다.
        </p>
        <div className="rounded-lg border border-slate-100 bg-background-muted p-4">
          <h2 className="text-sm font-semibold text-slate-800 mb-2">
            예시 단축키 스니펫
          </h2>
          <ul className="space-y-1 text-xs text-slate-600">
            <li>· Ctrl + K → Command Palette 열기</li>
            <li>· Ctrl + Shift + F → 전체 검색</li>
            <li>· Ctrl + / → 현재 줄 주석 토글</li>
          </ul>
        </div>
      </section>

      <aside className="app-card p-6 space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-800 mb-1">
            Phase 2 · Content
          </h2>
          <p className="text-xs text-slate-600">
            지식 베이스는 후속 단계에서 파일 기반 Markdown 뷰어와 트리 사이드바로
            확장됩니다.
          </p>
        </div>
      </aside>
    </div>
  );
}

function TodoWorkspace() {
  const todos = useNexusStore((s) => s.todos);
  const addTodo = useNexusStore((s) => s.addTodo);
  const toggleTodo = useNexusStore((s) => s.toggleTodo);
  const removeTodo = useNexusStore((s) => s.removeTodo);

  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");

  const sortedTodos = useMemo(() => {
    const now = new Date();
    const todayISO = now.toISOString().slice(0, 10);

    const today = todos.filter((t) => t.dueDate === todayISO);
    const others = todos.filter((t) => t.dueDate && t.dueDate !== todayISO);
    const undated = todos.filter((t) => !t.dueDate);

    const sortByDate = (a: typeof todos[number], b: typeof todos[number]) =>
      (a.dueDate || "").localeCompare(b.dueDate || "") ||
      (a.dueTime || "").localeCompare(b.dueTime || "");

    today.sort(sortByDate);
    others.sort(sortByDate);

    return [...today, ...others, ...undated];
  }, [todos]);

  const handleAdd = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    addTodo({
      title: trimmed,
      dueDate: dueDate || undefined,
      dueTime: dueTime || undefined,
    });
    setTitle("");
    setDueDate("");
    setDueTime("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <section className="app-card lg:col-span-2 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-slate-900">
            Smart To-do · 오늘 해야 할 일
          </h1>
        </div>

        <div className="grid gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-end">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-700">
              할 일 제목
            </label>
            <input
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
              placeholder="예: KB 문서 업데이트, 보안 점검 회의 준비..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAdd();
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700">
                마감 기한 (Due Date)
              </label>
              <input
                type="date"
                className="w-full rounded-xl border border-slate-200 bg-white px-2 py-1.5 text-xs outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700">
                시간 (Time)
              </label>
              <input
                type="time"
                className="w-full rounded-xl border border-slate-200 bg-white px-2 py-1.5 text-xs outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
              />
            </div>
          </div>
          <div className="md:col-span-2 flex justify-end">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center rounded-xl bg-primary px-4 py-2 text-xs font-medium text-white shadow-sm hover:bg-primary/90"
            >
              To-do 추가
            </button>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 space-y-2">
          <h2 className="text-xs font-semibold text-slate-700 uppercase">
            타임라인
          </h2>
          {sortedTodos.length === 0 ? (
            <p className="text-xs text-slate-500">
              아직 등록된 할 일이 없습니다. 상단 입력창에서 첫 To-do 를 추가해
              보세요.
            </p>
          ) : (
            <ul className="space-y-1.5 text-xs">
              {sortedTodos.map((todo) => (
                <li
                  key={todo.id}
                  id={`todo-${todo.id}`}
                  className={cn(
                    "flex items-center justify-between rounded-xl border border-slate-100 bg-white px-3 py-2",
                    todo.completed && "opacity-60"
                  )}
                >
                  <div className="flex items-start gap-2">
                    <button
                      type="button"
                      onClick={() => toggleTodo(todo.id)}
                      className={cn(
                        "mt-0.5 h-3.5 w-3.5 rounded border",
                        todo.completed
                          ? "border-emerald-500 bg-emerald-500"
                          : "border-slate-300 bg-white"
                      )}
                    />
                    <div>
                      <div
                        className={cn(
                          "text-[13px]",
                          todo.completed && "line-through"
                        )}
                      >
                        {todo.title}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {todo.dueDate ? (
                          <>
                            마감 {todo.dueDate}
                            {todo.dueTime && ` ${todo.dueTime}`}
                          </>
                        ) : (
                          "마감 기한 없음"
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeTodo(todo.id)}
                    className="text-[11px] text-danger hover:text-danger/80"
                  >
                    삭제
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <aside className="app-card p-6 space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-800 mb-1">
            Today Focus
          </h2>
          <p className="text-xs text-slate-600">
            오늘 마감인 항목이 상단에 먼저 보이도록 정렬되어 있습니다. 매일 아침
            오늘 마감만 먼저 처리해 보세요.
          </p>
        </div>
      </aside>
    </div>
  );
}

function VaultWorkspace() {
  const vaultUnlocked = useNexusStore((s) => s.vaultUnlocked);
  const unlockVault = useNexusStore((s) => s.unlockVault);
  const lockVault = useNexusStore((s) => s.lockVault);

  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleUnlock = () => {
    const ok = unlockVault(password);
    if (!ok) {
      setError("비밀번호가 올바르지 않습니다.");
    } else {
      setError(null);
      setPassword("");
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <section className="app-card lg:col-span-2 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-slate-900">
            Secure Vault · 보호된 메모
          </h1>
          {vaultUnlocked && (
            <button
              type="button"
              onClick={() => lockVault()}
              className="text-xs rounded-xl border border-slate-200 px-3 py-1 text-slate-600 hover:bg-slate-50"
            >
              다시 잠그기
            </button>
          )}
        </div>

        <div className="space-y-3">
          <label className="text-xs font-medium text-slate-700">
            Vault 비밀번호
          </label>
          <div className="flex gap-2 items-center">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleUnlock();
              }}
              className="w-48 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
              placeholder="데모: nexus"
            />
            <button
              type="button"
              onClick={handleUnlock}
              className="inline-flex items-center rounded-xl bg-primary px-4 py-2 text-xs font-medium text-white shadow-sm hover:bg-primary/90"
            >
              잠금 해제
            </button>
          </div>
          {error && (
            <p className="text-[11px] text-danger mt-1">{error}</p>
          )}
        </div>

        <div className="relative mt-4">
          <div
            className={cn(
              "rounded-lg border border-slate-100 bg-background-muted p-4 transition-all",
              !vaultUnlocked && "blur-md pointer-events-none select-none"
            )}
          >
            <h2 className="text-sm font-semibold text-slate-800 mb-2">
              Vault 내용 (Demo)
            </h2>
            <ul className="space-y-1 text-xs text-slate-600">
              <li>· VPN 계정 정보</li>
              <li>· 중요 시스템 접속용 백업 코드</li>
              <li>· 개인 보안 메모 템플릿</li>
            </ul>
          </div>
          {!vaultUnlocked && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full bg-slate-900/70 px-4 py-1.5 text-[11px] text-slate-50">
                비밀번호를 입력하면 블러가 해제됩니다.
              </div>
            </div>
          )}
        </div>
      </section>

      <aside className="app-card p-6 space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-800 mb-1">
            Security Note
          </h2>
          <p className="text-xs text-slate-600">
            실제 서비스에서는 브라우저 LocalStorage 대신 안전한 백엔드 저장소와
            암호화 키 관리가 필요합니다. 현재는 데모용으로만 사용하세요.
          </p>
        </div>
      </aside>
    </div>
  );
}

