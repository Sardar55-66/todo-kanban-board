// src/components/NewTaskForm.tsx
import React, { useState } from 'react';
import { useBoardStore } from '../store/boardStore';
import './styles/_NewTaskForm.scss';

export const NewTaskForm: React.FC<{ defaultColumn?: string }> = ({ defaultColumn = 'todo' }) => {
  const addTask = useBoardStore((s) => s.addTask);
  const columns = useBoardStore((s) => s.columns);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [col, setCol] = useState(defaultColumn);

  let btnClass = 'newtask-btn newtask-btn-todo';
  if (col === 'inprogress') btnClass = 'newtask-btn newtask-btn-inprogress';
  if (col === 'done') btnClass = 'newtask-btn newtask-btn-done';

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(col, title.trim(), desc.trim());
    setTitle(''); setDesc('');
  };

  return (
    <form onSubmit={onSubmit} className="newtask-form">
      <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Название задачи" className="newtask-input" />
      <textarea value={desc} onChange={(e)=>setDesc(e.target.value)} placeholder="Описание (опц.)" className="newtask-textarea" />
      <div className="newtask-row">
        <select value={col} onChange={(e)=>setCol(e.target.value)} className="newtask-select">
          {Object.values(columns).map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
        <button className={btnClass}>
          Добавить
        </button>
      </div>
    </form>
  );
};
