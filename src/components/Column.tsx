// src/components/Column.tsx
import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import type { Column as ColumnType, Task } from '../types';
import { TaskCard } from './TaskCard';
import './styles/_Column.scss';

interface Props {
  column: ColumnType;
  tasks: Task[];
}

export const Column: React.FC<Props> = ({ column, tasks }) => {
  let columnClass = 'column column-todo', titleClass = 'column-title column-title-todo';
  if (column.id === 'inprogress') {
    columnClass = 'column column-inprogress'; titleClass = 'column-title column-title-inprogress';
  } else if (column.id === 'done') {
    columnClass = 'column column-done'; titleClass = 'column-title column-title-done';
  }

  return (
    <div className={columnClass}>
      <div className="column-header">
        <h3 className={titleClass}>{column.title}</h3>
        <span className="column-count">{tasks.length}</span>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`column-tasks${snapshot.isDraggingOver ? ' column-tasks-dragover' : ''}`}
          >
            {tasks.map((t, idx) => <TaskCard key={t.id} task={t} index={idx} />)}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};
