// src/components/Board.tsx
import React from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd';
import { useBoardStore } from '../store/boardStore';
import { Column } from './Column';
import { NewTaskForm } from './NewTaskForm';
import './styles/_Board.scss';

export const Board: React.FC = () => {
  const columns = useBoardStore((s) => s.columns);
  const columnOrder = useBoardStore((s) => s.columnOrder);
  const tasks = useBoardStore((s) => s.tasks);
  const moveTask = useBoardStore((s) => s.moveTask);
  const reorderInColumn = useBoardStore((s) => s.reorderInColumn);

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;

    if (source.droppableId === destination.droppableId) {
      reorderInColumn(source.droppableId, source.index, destination.index);
    } else {
      moveTask(
        source.droppableId,
        destination.droppableId,
        source.index,
        destination.index,
        draggableId
      );
    }
  };

  return (
    <div className="board-root">
      <NewTaskForm />
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="board-columns">
          {columnOrder.map((colId) => {
            const col = columns[colId];
            const colTasks = col.taskIds
              .map((id) => tasks[id])
              .filter(Boolean);
            return (
              <Column key={col.id} column={col} tasks={colTasks} />
            );
          })}
        </div>
      </DragDropContext>
    </div>
  );
};
