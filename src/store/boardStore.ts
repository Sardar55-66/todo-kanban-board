// src/store/boardStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { nanoid } from 'nanoid';
import type { Column, Task } from '../types';

// Описание стора
interface BoardState {
  tasks: Record<string, Task>;
  columns: Record<string, Column>;
  columnOrder: string[];

  addTask: (columnId: string, title: string, description?: string) => void;
  moveTask: (
    sourceCol: string,
    destCol: string,
    sourceIdx: number,
    destIdx: number,
    taskId: string
  ) => void;
  reorderInColumn: (
    columnId: string,
    startIdx: number,
    endIdx: number
  ) => void;
  editTask: (taskId: string, title: string, description: string) => void;
}

// Стор
export const useBoardStore = create<BoardState>()(
  persist<BoardState>(
    (set, get) => ({
      tasks: {},

      columns: {
        todo: { id: 'todo', title: 'Todo', taskIds: [] },
        inprogress: { id: 'inprogress', title: 'In Progress', taskIds: [] },
        done: { id: 'done', title: 'Done', taskIds: [] },
      },

      columnOrder: ['todo', 'inprogress', 'done'],

      addTask: (columnId, title, description = '') => {
        const id = nanoid();
        const newTask: Task = {
          id,
          title,
          description,
          createdAt: Date.now(),
        };

        set((state) => ({
          tasks: { ...state.tasks, [id]: newTask },
          columns: {
            ...state.columns,
            [columnId]: {
              ...state.columns[columnId],
              taskIds: [id, ...state.columns[columnId].taskIds],
            },
          },
        }));
      },

      moveTask: (sourceCol, destCol, sourceIdx, destIdx, taskId) => {
        set((state) => {
          if (!state.columns[sourceCol] || !state.columns[destCol]) return state;

          const sourceTaskIds = [...state.columns[sourceCol].taskIds];
          sourceTaskIds.splice(sourceIdx, 1);

          const destTaskIds = [...state.columns[destCol].taskIds];
          destTaskIds.splice(destIdx, 0, taskId);

          return {
            columns: {
              ...state.columns,
              [sourceCol]: {
                ...state.columns[sourceCol],
                taskIds: sourceTaskIds,
              },
              [destCol]: {
                ...state.columns[destCol],
                taskIds: destTaskIds,
              },
            },
          };
        });
      },

      reorderInColumn: (columnId, startIdx, endIdx) => {
        set((state) => {
          const newTaskIds = [...state.columns[columnId].taskIds];
          const [removed] = newTaskIds.splice(startIdx, 1);
          newTaskIds.splice(endIdx, 0, removed);

          return {
            columns: {
              ...state.columns,
              [columnId]: {
                ...state.columns[columnId],
                taskIds: newTaskIds,
              },
            },
          };
        });
      },

      editTask: (taskId, title, description) => {
        set((state) => {
          if (!state.tasks[taskId]) return state;
          return {
            tasks: {
              ...state.tasks,
              [taskId]: {
                ...state.tasks[taskId],
                title,
                description,
              },
            },
          };
        });
      },
    }),
    {
      name: 'kanban-storage', // localStorage key
    }
  )
);
