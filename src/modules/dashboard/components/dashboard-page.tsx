'use client';

import { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ClipboardCheck,
  Clock3,
  GraduationCap,
  Search,
  UsersRound,
} from 'lucide-react';
import {
  dashboardStats,
  enrollmentTrend,
  recentActivity,
  upcomingClasses,
} from '@/modules/dashboard/data/dashboard-demo-data';

const statIcons = [BookOpen, UsersRound, GraduationCap, CalendarDays];

const statTone = {
  blue: 'bg-blue-50 text-[#2563EB]',
  green: 'bg-green-50 text-[#16A34A]',
  amber: 'bg-amber-50 text-[#D97706]',
  slate: 'bg-slate-100 text-slate-600',
};

export function DashboardPage() {
  const [query, setQuery] = useState('');
  const filteredClasses = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('pt-PT');
    if (!normalizedQuery) return upcomingClasses;
    return upcomingClasses.filter((item) =>
      `${item.name} ${item.code} ${item.trainer}`.toLocaleLowerCase('pt-PT').includes(normalizedQuery),
    );
  }, [query]);

  return (
    <div className="space-y-7 sm:space-y-8">
      <section className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-slate-500">Quarta-feira, 18 de junho de 2025</p>
          <h1 className="mt-2 text-[26px] font-semibold tracking-tight text-[#0F172A] sm:text-[30px]">
            Visão geral
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">Bom dia, equipa. Aqui está o resumo da formação.</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="relative block w-full min-w-0 sm:w-[230px]">
            <Search aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <span className="sr-only">Pesquisar turmas</span>
            <input
              className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-white pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Pesquisar turmas..."
              type="search"
              value={query}
            />
          </label>
          <button
            aria-label="Notificações"
            className="relative grid size-10 shrink-0 place-items-center rounded-lg border border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50"
          >
            <Bell size={17} strokeWidth={1.8} />
            <span aria-label="1 notificação por ler" className="absolute right-[9px] top-[8px] size-1.5 rounded-full bg-[#EF4444]" />
          </button>
        </div>
      </section>

      <section aria-label="Indicadores principais" className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat, index) => {
          const Icon = statIcons[index];
          return (
            <article key={stat.label} className="rounded-lg border border-[#E2E8F0] bg-white p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">{stat.label}</span>
                <span className={`grid size-9 place-items-center rounded-lg text-sm font-semibold ${statTone[stat.tone]}`}>
                  <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
                </span>
              </div>
              <div className="mt-3 flex items-end justify-between gap-2">
                <strong className="text-[28px] leading-none font-semibold tracking-tight">{stat.value}</strong>
                <span className="pb-0.5 text-[11px] font-medium text-slate-500">{stat.change}</span>
              </div>
            </article>
          );
        })}
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(340px,0.9fr)]">
        <article className="rounded-lg border border-[#E2E8F0] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold">Inscrições ao longo do tempo</h2>
              <p className="mt-1 text-xs text-slate-500">Evolução de novas inscrições · 2025</p>
            </div>
            <button className="flex h-8 items-center gap-2 rounded-md border border-[#E2E8F0] px-2.5 text-[11px] font-medium text-slate-600 hover:bg-slate-50">
              Últimos 6 meses
              <ArrowDownRight aria-hidden="true" size={14} />
            </button>
          </div>
          <div className="mt-6 grid grid-cols-[32px_1fr] gap-3">
            <div className="flex h-[172px] flex-col justify-between pb-6 text-right text-[10px] text-slate-400">
              <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
            </div>
            <div className="relative flex h-[172px] items-end justify-around gap-2 border-b border-l border-[#E2E8F0] px-3 pb-0 sm:px-6">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-6">
                {[0, 1, 2, 3].map((line) => <span className="border-t border-dashed border-slate-100" key={line} />)}
              </div>
              {enrollmentTrend.map((point) => (
                <div className="z-[1] flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2" key={point.month}>
                  <span className="text-[10px] font-medium text-slate-500">{point.value}</span>
                  <div
                    aria-label={`${point.month}: ${point.value} inscrições`}
                    className={`w-full max-w-10 rounded-t-[4px] ${point.month === 'Jun' ? 'bg-[#2563EB]' : 'bg-blue-100'}`}
                    role="img"
                    style={{ height: `${point.value * 1.05}px` }}
                  />
                  <span className="absolute translate-y-6 text-[10px] text-slate-400">{point.month}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 flex items-center gap-2 text-[11px] text-slate-500">
            <span className="size-2 rounded-sm bg-[#2563EB]" /> Inscrições confirmadas
            <span className="ml-auto flex items-center gap-1 font-medium text-[#16A34A]"><ArrowUpRight size={14} /> 12,8%</span>
            <span>face ao período anterior</span>
          </div>
        </article>

        <article className="rounded-lg border border-[#E2E8F0] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold">Próximas turmas</h2>
              <p className="mt-1 text-xs text-slate-500">Sessões agendadas para esta semana</p>
            </div>
            <button aria-label="Ver todas as turmas" className="grid size-8 place-items-center rounded-md text-slate-500 hover:bg-slate-100">
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="mt-4 divide-y divide-[#E2E8F0]">
            {filteredClasses.length ? filteredClasses.map((item) => (
              <div className="flex gap-3 py-3.5 first:pt-1" key={item.code}>
                <div className="flex h-[46px] w-[48px] shrink-0 flex-col items-center justify-center rounded-md bg-slate-50 text-slate-600">
                  <span className="text-[9px] font-semibold uppercase text-[#2563EB]">Jun</span>
                  <span className="text-sm font-semibold leading-4">{item.date.split(' ')[0]}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                    <h3 className="truncate text-xs font-semibold">{item.name}</h3>
                    <span className={`rounded px-1.5 py-0.5 text-[9px] font-medium ${item.status === 'Quase completa' ? 'bg-amber-50 text-amber-700' : item.status === 'A decorrer' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'}`}>
                      {item.status}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-500">
                    <span className="flex items-center gap-1"><Clock3 size={12} />{item.schedule}</span>
                    <span className="truncate">{item.trainer}</span>
                  </div>
                </div>
              </div>
            )) : (
              <p className="py-8 text-center text-xs text-slate-500">Não foram encontradas turmas.</p>
            )}
          </div>
          <button className="mt-1 flex w-full items-center justify-center gap-2 rounded-md py-2 text-xs font-semibold text-[#2563EB] hover:bg-blue-50">
            Ver agenda completa <ArrowRight size={14} />
          </button>
        </article>
      </section>

      <section className="rounded-lg border border-[#E2E8F0] bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold">Atividade recente</h2>
            <p className="mt-1 text-xs text-slate-500">Acompanhe as atualizações mais recentes</p>
          </div>
          <button aria-label="Ver atividade recente" className="grid size-8 place-items-center rounded-md text-slate-500 hover:bg-slate-100">
            <ArrowRight size={16} />
          </button>
        </div>
        <div className="mt-4 grid grid-cols-1 divide-y divide-[#E2E8F0] sm:grid-cols-2 sm:divide-y-0">
          {recentActivity.map((item, index) => (
            <div className={`flex min-w-0 items-center gap-3 py-3.5 ${index % 2 === 0 ? 'sm:pr-6' : 'sm:border-l sm:border-[#E2E8F0] sm:pl-6'} ${index >= 2 ? 'sm:border-t sm:border-[#E2E8F0]' : ''}`} key={item.title}>
              <span className={`grid size-9 shrink-0 place-items-center rounded-full ${item.kind === 'enrollment' ? 'bg-blue-50 text-[#2563EB]' : item.kind === 'attendance' ? 'bg-green-50 text-green-700' : item.kind === 'assessment' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>
                {item.kind === 'enrollment' ? <UsersRound size={16} /> : item.kind === 'attendance' ? <Check size={16} /> : item.kind === 'assessment' ? <ClipboardCheck size={16} /> : <CalendarDays size={16} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold">{item.title}</span>
                <span className="mt-1 block truncate text-[11px] text-slate-500">{item.detail}</span>
              </span>
              <span className="shrink-0 text-[10px] text-slate-400">{item.time}</span>
            </div>
          ))}
        </div>
      </section>
      <p className="text-center text-[10px] text-slate-400">Dados demonstrativos · Última atualização: hoje, 09:42</p>
    </div>
  );
}