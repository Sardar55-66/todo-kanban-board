// src/App.tsx
import { Board } from './components/Board';
import './App.scss';

export default function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-header-inner">
          <h1 className="app-title">Kanban • React + TS + SCSS</h1>
        </div>
      </header>

      <main className="app-main">
        <Board />
      </main>
    </div>
  );
}
