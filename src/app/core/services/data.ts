import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface DashboardStats {
  waterIntake: { current: number; goal: number; unit: string };
  meditation: { current: number; goal: number; unit: string };
  sleep: { current: number; unit: string };
  date: string;
}

export interface Habit {
  id: string;
  name: string;
  goal: string;
  frequency: string;
  completed: boolean;
  icon: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  mood: string;
  moodEmoji: string;
  notes: string;
}

export interface ProgressData {
  week: Array<{ day: string; water: number; meditation: number; sleep: number }>;
  month: Array<{ week: string; water: number; meditation: number; sleep: number }>;
}

@Injectable({
  providedIn: 'root'
})
export class Data {

  constructor() { }

  getDashboardStats(): Observable<DashboardStats> {
    const stats: DashboardStats = {
      waterIntake: { current: 3, goal: 8, unit: 'glasses' },
      meditation: { current: 10, goal: 20, unit: 'mins' },
      sleep: { current: 7, unit: 'hrs' },
      date: new Date().toLocaleDateString()
    };
    return of(stats);
  }

  getHabits(): Observable<Habit[]> {
    const habits: Habit[] = [
      {
        id: '1',
        name: 'Drink Water',
        goal: '8 glasses',
        frequency: 'Daily',
        completed: false,
        icon: 'local_drink'
      },
      {
        id: '2',
        name: 'Meditation',
        goal: '20 minutes',
        frequency: 'Daily',
        completed: true,
        icon: 'self_improvement'
      },
      {
        id: '3',
        name: 'Exercise',
        goal: '30 minutes',
        frequency: 'Daily',
        completed: false,
        icon: 'fitness_center'
      },
      {
        id: '4',
        name: 'Read Book',
        goal: '30 minutes',
        frequency: 'Daily',
        completed: false,
        icon: 'menu_book'
      },
      {
        id: '5',
        name: 'Sleep Early',
        goal: 'Before 11 PM',
        frequency: 'Daily',
        completed: true,
        icon: 'bedtime'
      }
    ];
    return of(habits);
  }

  addHabit(habit: Omit<Habit, 'id' | 'completed'>): Observable<Habit> {
    const newHabit: Habit = {
      ...habit,
      id: Date.now().toString(),
      completed: false
    };
    return of(newHabit);
  }

  getJournalEntries(): Observable<JournalEntry[]> {
    const entries: JournalEntry[] = [
      {
        id: '1',
        date: '2025-09-30',
        mood: 'Great',
        moodEmoji: '😊',
        notes: 'Had a wonderful meditation session this morning. Feeling energized and positive!'
      },
      {
        id: '2',
        date: '2025-09-29',
        mood: 'Good',
        moodEmoji: '🙂',
        notes: 'Managed to complete my exercise routine. Feeling accomplished.'
      },
      {
        id: '3',
        date: '2025-09-28',
        mood: 'Okay',
        moodEmoji: '😐',
        notes: 'Had some stress from work but managed it well with breathing exercises.'
      },
      {
        id: '4',
        date: '2025-09-27',
        mood: 'Excellent',
        moodEmoji: '😄',
        notes: 'Perfect day! All habits completed and feeling fantastic.'
      }
    ];
    return of(entries);
  }

  addJournalEntry(entry: Omit<JournalEntry, 'id' | 'date'>): Observable<JournalEntry> {
    const newEntry: JournalEntry = {
      ...entry,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0]
    };
    return of(newEntry);
  }

  getProgressData(): Observable<ProgressData> {
    const progressData: ProgressData = {
      week: [
        { day: 'Mon', water: 6, meditation: 15, sleep: 7 },
        { day: 'Tue', water: 8, meditation: 20, sleep: 8 },
        { day: 'Wed', water: 5, meditation: 10, sleep: 6 },
        { day: 'Thu', water: 7, meditation: 25, sleep: 7 },
        { day: 'Fri', water: 9, meditation: 30, sleep: 8 },
        { day: 'Sat', water: 6, meditation: 15, sleep: 9 },
        { day: 'Sun', water: 8, meditation: 20, sleep: 7 }
      ],
      month: [
        { week: 'Week 1', water: 42, meditation: 140, sleep: 49 },
        { week: 'Week 2', water: 45, meditation: 160, sleep: 52 },
        { week: 'Week 3', water: 38, meditation: 130, sleep: 48 },
        { week: 'Week 4', water: 49, meditation: 145, sleep: 51 }
      ]
    };
    return of(progressData);
  }
}
