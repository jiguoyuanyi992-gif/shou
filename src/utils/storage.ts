export interface DailyTasks {
  bpPill: boolean;
  lipidPill: boolean;
  ivTherapy: boolean;
  bpMeasured: boolean;
  water: number;
  lastUpdated: string;
}

export interface BPRecord {
  date: string;
  systolic: number;
  diastolic: number;
  pulse: number;
}

export type Mood = 'good' | 'ok' | 'bad';

export interface MoodEntry {
  date: string;
  mood: Mood;
}

export interface IVTherapy {
  lastDate: string;
  intervalDays: number;
}

export interface UserSettings {
  soundEnabled: boolean;
  name: string;
}

export interface AppData {
  tasks: DailyTasks;
  bpRecords: BPRecord[];
  moods: MoodEntry[];
  ivTherapy: IVTherapy;
  settings: UserSettings;
}

const STORAGE_KEY = 'guardian_data';

const defaultTasks: DailyTasks = {
  bpPill: false,
  lipidPill: false,
  ivTherapy: false,
  bpMeasured: false,
  water: 0,
  lastUpdated: new Date().toDateString(),
};

const defaultSettings: UserSettings = {
  soundEnabled: true,
  name: '',
};

function getTodayStr(): string {
  return new Date().toDateString();
}

function getDefaultData(): AppData {
  return {
    tasks: { ...defaultTasks, lastUpdated: getTodayStr() },
    bpRecords: [],
    moods: [],
    ivTherapy: { lastDate: '', intervalDays: 180 },
    settings: { ...defaultSettings },
  };
}

export function loadData(): AppData {
  if (typeof window === 'undefined') return getDefaultData();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultData();
    const data = JSON.parse(raw) as AppData;
    if (data.tasks.lastUpdated !== getTodayStr()) {
      data.tasks = { ...defaultTasks, lastUpdated: getTodayStr() };
    }
    return data;
  } catch {
    return getDefaultData();
  }
}

export function saveData(data: AppData): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function saveTasks(tasks: DailyTasks): void {
  const data = loadData();
  data.tasks = tasks;
  saveData(data);
}

export function addBPRecord(record: BPRecord): void {
  const data = loadData();
  data.bpRecords.push(record);
  data.bpRecords.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  saveData(data);
}

export function addMood(mood: Mood): void {
  const data = loadData();
  const today = getTodayStr();
  const existing = data.moods.findIndex(m => m.date === today);
  if (existing >= 0) {
    data.moods[existing].mood = mood;
  } else {
    data.moods.push({ date: today, mood });
  }
  saveData(data);
}

export function updateIVTherapy(iv: IVTherapy): void {
  const data = loadData();
  data.ivTherapy = iv;
  saveData(data);
}

export function getTodayMood(): Mood | null {
  const data = loadData();
  const entry = data.moods.find(m => m.date === getTodayStr());
  return entry ? entry.mood : null;
}

export function getConsecutiveDays(): number {
  const data = loadData();
  let count = 0;
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toDateString();
    const dayTasks = data.bpRecords.some(r => new Date(r.date).toDateString() === dateStr) ||
      data.moods.some(m => m.date === dateStr) ||
      (i === 0 && (data.tasks.bpPill || data.tasks.lipidPill));
    if (dayTasks) {
      count++;
    } else if (i > 0) {
      break;
    }
  }
  return count;
}

export function getMonthlyMedicationRate(): number {
  if (typeof window === 'undefined') return 0;
  const data = loadData();
  const today = new Date();
  const daysPassed = today.getDate();
  let daysWithMedication = 0;

  for (let d = 1; d <= daysPassed; d++) {
    const date = new Date(today.getFullYear(), today.getMonth(), d);
    const dateStr = date.toDateString();
    const hasBP = data.bpRecords.some(r => new Date(r.date).toDateString() === dateStr);
    const hasMood = data.moods.some(m => m.date === dateStr);
    if (hasBP || hasMood) daysWithMedication++;
  }

  return daysPassed > 0 ? Math.round((daysWithMedication / daysPassed) * 100) : 0;
}

export function getCalendarDays(year: number, month: number): { day: number; taken: boolean; isToday: boolean; isCurrentMonth: boolean }[] {
  const data = loadData();
  const today = new Date();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDayOfWeek = firstDay.getDay();
  const result: { day: number; taken: boolean; isToday: boolean; isCurrentMonth: boolean }[] = [];

  for (let i = 0; i < startDayOfWeek; i++) {
    result.push({ day: 0, taken: false, isToday: false, isCurrentMonth: false });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    const dateStr = date.toDateString();
    const isToday = date.toDateString() === today.toDateString();
    const taken = data.bpRecords.some(r => new Date(r.date).toDateString() === dateStr) ||
      data.moods.some(m => m.date === dateStr);
    result.push({ day: d, taken, isToday, isCurrentMonth: true });
  }

  return result;
}

export function getDaysUntilNextIV(): number {
  const data = loadData();
  if (!data.ivTherapy.lastDate) return -1;
  const last = new Date(data.ivTherapy.lastDate);
  const next = new Date(last);
  next.setDate(next.getDate() + data.ivTherapy.intervalDays);
  const now = new Date();
  const diff = Math.ceil((next.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(diff, 0);
}
