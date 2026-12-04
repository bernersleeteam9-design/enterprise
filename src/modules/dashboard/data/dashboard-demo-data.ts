export const dashboardStats = [
  { label: 'Cursos ativos', value: '12', change: '+2 este mês', tone: 'blue' },
  { label: 'Formandos', value: '248', change: '+18 este mês', tone: 'green' },
  { label: 'Formadores', value: '18', change: 'Equipa ativa', tone: 'amber' },
  { label: 'Turmas', value: '9', change: '3 a decorrer', tone: 'slate' },
] as const;

export const enrollmentTrend = [
  { month: 'Jan', value: 38 },
  { month: 'Fev', value: 52 },
  { month: 'Mar', value: 44 },
  { month: 'Abr', value: 68 },
  { month: 'Mai', value: 57 },
  { month: 'Jun', value: 82 },
] as const;

export const upcomingClasses = [
  {
    name: 'Gestão de Projetos',
    code: 'GP-2025-04',
    date: '18 Jun',
    schedule: '09:00 — 13:00',
    trainer: 'Marta Costa',
    status: 'A decorrer',
  },
  {
    name: 'Marketing Digital',
    code: 'MD-2025-08',
    date: '19 Jun',
    schedule: '14:00 — 18:00',
    trainer: 'Tiago Ferreira',
    status: 'Quase completa',
  },
  {
    name: 'Excel Avançado',
    code: 'EX-2025-03',
    date: '20 Jun',
    schedule: '09:30 — 12:30',
    trainer: 'Ana Ribeiro',
    status: 'Inscrições abertas',
  },
] as const;

export const recentActivity = [
  {
    title: 'Nova inscrição confirmada',
    detail: 'Inês Almeida · Gestão de Projetos',
    time: 'Há 12 min',
    kind: 'enrollment',
  },
  {
    title: 'Presenças registadas',
    detail: 'Comunicação Empresarial · Turma CE-02',
    time: 'Há 48 min',
    kind: 'attendance',
  },
  {
    title: 'Avaliação concluída',
    detail: 'Fundamentos de Marketing · 16 formandos',
    time: 'Há 2 h',
    kind: 'assessment',
  },
  {
    title: 'Nova turma criada',
    detail: 'Excel Avançado · Início a 20 Jun',
    time: 'Ontem',
    kind: 'class',
  },
] as const;