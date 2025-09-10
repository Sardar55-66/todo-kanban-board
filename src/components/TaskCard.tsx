// src/components/TaskCard.tsx
import React, { useState } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import type { Task } from '../types';
import { useBoardStore } from '../store/boardStore';
import './styles/_TaskCard.scss';

interface Props {
  task: Task;
  index: number;
}

export const TaskCard: React.FC<Props> = ({ task, index }) => {
  const columns = useBoardStore((s) => s.columns);
  const editTask = useBoardStore((s) => s.editTask);
  const columnId = Object.keys(columns).find(colId => columns[colId].taskIds.includes(task.id));

  let cardClass = 'task-card task-card-todo';
  if (columnId === 'inprogress') {
    cardClass = 'task-card task-card-inprogress';
  } else if (columnId === 'done') {
    cardClass = 'task-card task-card-done';
  }

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [desc, setDesc] = useState(task.description || '');

  const handleSave = () => {
    if (title.trim()) {
      editTask(task.id, title.trim(), desc);
      setEditing(false);
    }
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={cardClass + (snapshot.isDragging ? ' task-card-dragging' : '')}
        >
          <div className="task-card-header">
            {editing ? (
              <input
                className="task-card-edit-title"
                value={title}
                onChange={e => setTitle(e.target.value)}
                autoFocus
              />
            ) : (
              <div className="task-card-title">{task.title}</div>
            )}
            <button
              className="task-card-edit-btn"
              onClick={e => { e.stopPropagation(); setEditing(v => !v); }}
              title={editing ? 'Отмена' : 'Редактировать'}
              type="button"
            >
              {editing ? (
                <svg width="18" height="18" viewBox="0 0 20 20"><path d="M6 6l8 8M6 14L14 6" stroke="#888" strokeWidth="2" strokeLinecap="round"/></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 20 20"><path d="M4 13.5V16h2.5l7.1-7.1-2.5-2.5L4 13.5zm11.7-7.8a1 1 0 0 0-1.4 0l-1.1 1.1 2.5 2.5 1.1-1.1a1 1 0 0 0 0-1.4l-1.1-1.1z" fill="#888"/></svg>
              )}
            </button>
          </div>
          {editing ? (
            <textarea
              className="task-card-edit-desc"
              value={desc}
              onChange={e => setDesc(e.target.value)}
              rows={2}
            />
          ) : (
            task.description && (
              <div className="task-card-desc">{task.description}</div>
            )
          )}
          {editing && (
            <div className="task-card-edit-actions">
              <button className="task-card-save-btn" onClick={handleSave} type="button">Сохранить</button>
              <button className="task-card-cancel-btn" onClick={() => { setEditing(false); setTitle(task.title); setDesc(task.description || ''); }} type="button">Отмена</button>
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
};
