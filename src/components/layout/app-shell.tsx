'use client';

import { useState, type ReactNode } from 'react';
import {
  Activity,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Settings2,
  UsersRound,
  X,
} from 'lucide-react';

const navigation = [
  { label: 'Visão geral', icon: LayoutDashboard, active: true },
  { label: 'Cursos', icon: BookOpen },
  { label: 'Turmas', icon: CalendarDays },
  { label: 'Inscrições', icon: ClipboardCheck },
  { label: 'Formadores', icon: GraduationCap },
  { label: 'Formandos', icon: UsersRound },
  { label: 'Presenças', icon: Activity },
  { label: 'Avaliações', icon: ClipboardCheck },
  { label: 'Resultados', icon: ClipboardCheck },
];

export function AppShell({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {sidebarOpen && (
        <button
          aria-label="Fechar navegação"
          className="fixed inset-0 z-30 bg-slate-950/35 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col border-r border-[#E2E8F0] bg-white transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex h-[72px] items-center justify-between border-b border-[#E2E8F0] px-6">
          <a aria-label="FORMA, página inicial" className="flex items-center gap-3" href="/">
            <span className="grid size-9 place-items-center rounded-lg bg-[#2563EB] text-sm font-bold text-white">
              F
            </span>
            <span className="text-[19px] font-bold tracking-[0.01em]">FORMA</span>
          </a>
          <button
            aria-label="Fechar menu"
            className="grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={19} />
          </button>
        </div>

        <nav aria-label="Navegação principal" className="flex-1 overflow-y-auto px-3 py-6">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Menu principal
          </p>
          <ul className="space-y-1">
            {navigation.map(({ label, icon: Icon, active }) => (
              <li key={label}>
                <a
                  aria-current={active ? 'page' : undefined}
                  className={`flex h-10 items-center gap-3 rounded-lg px-3 text-[13px] font-medium transition-colors ${active ? 'bg-blue-50 text-[#2563EB]' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                  href={active ? '/' : '#'}
                  onClick={(event) => {
                    if (!active) event.preventDefault();
                    setSidebarOpen(false);
                  }}
                >
                  <Icon aria-hidden="true" size={17} strokeWidth={active ? 2.2 : 1.8} />
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-[#E2E8F0] p-3">
          <button className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-[13px] font-medium text-slate-600 hover:bg-slate-50">
            <Settings2 aria-hidden="true" size={17} strokeWidth={1.8} />
            Configurações
          </button>
          <div className="mt-3 flex items-center gap-3 border-t border-[#E2E8F0] px-2 pt-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
              AC
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold">Administrador</span>
              <span className="mt-0.5 block truncate text-[11px] text-slate-500">Equipa FORMA</span>
            </span>
          </div>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-[#E2E8F0] bg-white/95 px-4 backdrop-blur sm:px-7 lg:px-9">
          <div className="flex items-center gap-3">
            <button
              aria-label="Abrir menu"
              className="grid size-10 place-items-center rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <span className="hidden text-xs text-slate-400 sm:inline">FORMA</span>
            <span aria-hidden="true" className="hidden text-slate-300 sm:inline">/</span>
            <span className="text-sm font-semibold text-slate-800">Visão geral</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-slate-500 sm:block">Quarta-feira, 18 de junho</span>
            <span className="grid size-9 place-items-center rounded-full bg-blue-50 text-xs font-semibold text-[#2563EB] sm:hidden">
              AC
            </span>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-7 sm:py-8 lg:px-9 lg:py-9">
          {children}
        </main>
      </div>
    </div>
  );
}