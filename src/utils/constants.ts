import { CompletionStage, DdlUrgency, ProjectStatus, Task, TaskPriority, TaskStatus } from '../types/models';

export const APP_VERSION = '1.0.0';
export const EXPORT_SCHEMA_VERSION = 1;

export interface PriorityMeta {
  value: TaskPriority;
  label: string;
  shortLabel: string;
  rank: number;
  textClass: string;
  bgClass: string;
  borderClass: string;
  barClass: string;
  dotColor: string;
}

export const PRIORITY_META: Record<TaskPriority, PriorityMeta> = {
  P1: {
    value: 'P1',
    label: '高优先级',
    shortLabel: '高',
    rank: 1,
    textClass: 'text-rose-700 dark:text-rose-300',
    bgClass: 'bg-rose-50/90 dark:bg-rose-950/45',
    borderClass: 'border-rose-200/90 dark:border-rose-900/70',
    barClass: 'bg-rose-500/20 border-rose-400/70 text-rose-950 dark:bg-rose-500/25 dark:border-rose-500/60 dark:text-rose-100',
    dotColor: '#E11D48',
  },
  P2: {
    value: 'P2',
    label: '中优先级',
    shortLabel: '中',
    rank: 2,
    textClass: 'text-amber-700 dark:text-amber-300',
    bgClass: 'bg-amber-50/90 dark:bg-amber-950/40',
    borderClass: 'border-amber-200/90 dark:border-amber-900/70',
    barClass: 'bg-amber-500/20 border-amber-400/70 text-amber-950 dark:bg-amber-500/25 dark:border-amber-500/60 dark:text-amber-100',
    dotColor: '#D97706',
  },
  P3: {
    value: 'P3',
    label: '低优先级',
    shortLabel: '低',
    rank: 3,
    textClass: 'text-sky-700 dark:text-sky-300',
    bgClass: 'bg-sky-50/90 dark:bg-sky-950/40',
    borderClass: 'border-sky-200/90 dark:border-sky-900/70',
    barClass: 'bg-sky-500/20 border-sky-400/70 text-sky-950 dark:bg-sky-500/25 dark:border-sky-500/60 dark:text-sky-100',
    dotColor: '#0284C7',
  },
  P4: {
    value: 'P4',
    label: '无优先级',
    shortLabel: '无',
    rank: 4,
    textClass: 'text-slate-600 dark:text-slate-400',
    bgClass: 'bg-slate-100/90 dark:bg-slate-800/70',
    borderClass: 'border-slate-200 dark:border-slate-700',
    barClass: 'bg-slate-500/15 border-slate-300 dark:bg-slate-700/50 dark:border-slate-600 text-slate-900 dark:text-slate-100',
    dotColor: '#64748B',
  },
};

export const PRIORITY_OPTIONS: TaskPriority[] = ['P1', 'P2', 'P3', 'P4'];

export interface StatusMeta {
  value: TaskStatus;
  label: string;
  textClass: string;
  bgClass: string;
  borderClass: string;
  accentHex: string;
}

export const STATUS_META: Record<TaskStatus, StatusMeta> = {
  not_started: {
    value: 'not_started',
    label: '未开始',
    textClass: 'text-slate-600 dark:text-slate-400',
    bgClass: 'bg-slate-100/80 dark:bg-slate-800/70',
    borderClass: 'border-slate-200 dark:border-slate-700',
    accentHex: '#64748B',
  },
  in_progress: {
    value: 'in_progress',
    label: '进行中',
    textClass: 'text-blue-700 dark:text-blue-300',
    bgClass: 'bg-blue-50/90 dark:bg-blue-950/45',
    borderClass: 'border-blue-200/90 dark:border-blue-900/70',
    accentHex: '#2563EB',
  },
  paused: {
    value: 'paused',
    label: '暂停',
    textClass: 'text-yellow-700 dark:text-yellow-300',
    bgClass: 'bg-yellow-50/90 dark:bg-yellow-950/40',
    borderClass: 'border-yellow-200/90 dark:border-yellow-900/70',
    accentHex: '#CA8A04',
  },
  completed: {
    value: 'completed',
    label: '已完成',
    textClass: 'text-emerald-700 dark:text-emerald-300',
    bgClass: 'bg-emerald-50/90 dark:bg-emerald-950/40',
    borderClass: 'border-emerald-200/90 dark:border-emerald-900/70',
    accentHex: '#16A34A',
  },
};

export const STATUS_OPTIONS: TaskStatus[] = ['not_started', 'in_progress', 'paused', 'completed'];

export const COMPLETION_STAGE_META: Record<
  CompletionStage,
  {
    value: CompletionStage;
    label: string;
    textClass: string;
    bgClass: string;
    borderClass: string;
  }
> = {
  pending_shipment: {
    value: 'pending_shipment',
    label: '待发货',
    textClass: 'text-amber-700 dark:text-amber-300',
    bgClass: 'bg-amber-50/90 dark:bg-amber-950/45',
    borderClass: 'border-amber-200/90 dark:border-amber-800/70',
  },
  finished: {
    value: 'finished',
    label: '已结束',
    textClass: 'text-emerald-700 dark:text-emerald-300',
    bgClass: 'bg-emerald-50/90 dark:bg-emerald-950/45',
    borderClass: 'border-emerald-200/90 dark:border-emerald-800/70',
  },
};

export const COMPLETION_STAGE_OPTIONS: CompletionStage[] = ['pending_shipment', 'finished'];

export function getTaskCompletionStage(
  task: Pick<Task, 'status' | 'completionStage'>
): CompletionStage | null {
  if (task.status !== 'completed') return null;
  return task.completionStage === 'finished' ? 'finished' : 'pending_shipment';
}

export const PROJECT_STATUS_META: Record<ProjectStatus, { label: string; textClass: string }> = {
  active: { label: '进行中', textClass: 'text-blue-700 dark:text-blue-300' },
  completed: { label: '已完成', textClass: 'text-emerald-700 dark:text-emerald-300' },
  paused: { label: '暂停', textClass: 'text-yellow-700 dark:text-yellow-300' },
  archived: { label: '归档', textClass: 'text-slate-500 dark:text-slate-400' },
};

// Vibrant dopamine palette for projects (bright, energetic, clearly separated hues)
export const PROJECT_COLORS = [
  { name: '草莓粉', hex: '#FF3B6B' },
  { name: '活力橙', hex: '#FF7A00' },
  { name: '芒果黄', hex: '#F59E0B' },
  { name: '青柠绿', hex: '#22C55E' },
  { name: '薄荷青', hex: '#00C2A8' },
  { name: '晴空蓝', hex: '#0EA5E9' },
  { name: '电光蓝', hex: '#3B82F6' },
  { name: '多巴胺紫', hex: '#A855F7' },
];

export const DDL_URGENCY_META: Record<
  DdlUrgency,
  { label: string; textClass: string; showBadge: boolean }
> = {
  overdue: {
    label: '已逾期',
    textClass: 'text-rose-700 dark:text-rose-400',
    showBadge: true,
  },
  due_today: {
    label: '今天截止',
    textClass: 'text-amber-700 dark:text-amber-400',
    showBadge: true,
  },
  due_3d: {
    label: '3天内截止',
    textClass: 'text-yellow-700 dark:text-yellow-400',
    showBadge: true,
  },
  due_7d: {
    label: '7天内截止',
    textClass: 'text-sky-700 dark:text-sky-400',
    showBadge: true,
  },
  upcoming: {
    label: '未到期',
    textClass: 'text-slate-500 dark:text-slate-400',
    showBadge: false,
  },
  completed: {
    label: '已完成',
    textClass: 'text-emerald-700 dark:text-emerald-400',
    showBadge: false,
  },
  none: {
    label: '无DDL',
    textClass: 'text-slate-400 dark:text-slate-500',
    showBadge: false,
  },
};
