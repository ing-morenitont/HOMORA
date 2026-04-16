import { create } from 'zustand';
import { Task, TaskCompletion } from '../types';

interface TasksState {
  tasks: Task[];
  completions: TaskCompletion[];
  isLoading: boolean;

  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  removeTask: (taskId: string) => void;
  addCompletion: (completion: TaskCompletion) => void;
  setCompletions: (completions: TaskCompletion[]) => void;
  isTaskCompletedToday: (taskId: string, uid: string) => boolean;
  setLoading: (loading: boolean) => void;
}

export const useTasksStore = create<TasksState>((set, get) => ({
  tasks: [],
  completions: [],
  isLoading: false,

  setTasks: (tasks) => set({ tasks }),

  addTask: (task) =>
    set((state) => ({ tasks: [task, ...state.tasks] })),

  updateTask: (taskId, updates) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === taskId ? { ...t, ...updates } : t
      ),
    })),

  removeTask: (taskId) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== taskId),
    })),

  addCompletion: (completion) =>
    set((state) => ({ completions: [completion, ...state.completions] })),

  setCompletions: (completions) => set({ completions }),

  isTaskCompletedToday: (taskId, uid) => {
    const today = new Date().toISOString().split('T')[0];
    return get().completions.some(
      (c) => c.taskId === taskId && c.uid === uid && c.date === today
    );
  },

  setLoading: (isLoading) => set({ isLoading }),
}));
