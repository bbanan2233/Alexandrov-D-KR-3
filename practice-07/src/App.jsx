import { useRef, useState } from 'react';
import { tasks as initialTasks, categories } from './data.js';
import { createInitialFilters } from './variant.js';
import { selectTasks, getTaskStats, addTask, updateTask, removeTask, toggleTask } from './domain/task-service.js';
import TaskForm from './components/TaskForm.jsx';
import TaskFilters from './components/TaskFilters.jsx';
import TaskList from './components/TaskList.jsx';
import TaskStats from './components/TaskStats.jsx';
import Icon from './components/Icon.jsx';

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filters, setFilters] = useState(createInitialFilters);
  const visibleTasks = selectTasks(tasks, filters);
  const stats = getTaskStats(tasks);
  const [editingId, setEditingId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const nextId = useRef(Math.max(...initialTasks.map(t => t.id), 0) + 1);
  const editingTask = tasks.find(t => t.id === editingId) ?? null;

  function openForm(id) {
    setEditingId(id);
    setFormOpen(true);
  }

  function save(value) {
    if (editingId !== null && !editingTask) return false;
    const id = editingId ?? nextId.current++;
    const change = editingId === null ? addTask(tasks, value, id) : updateTask(tasks, id, value);
    setTasks(change);
    setFormOpen(false);
    const shown = selectTasks(change, filters).some(t => t.id === id);
    setNotice(shown ? 'Задача сохранена.' : 'Задача сохранена, но не подходит под текущие фильтры.');
    return true;
  }

  function remove(id) {
    const task = tasks.find(t => t.id === id);
    if (task && window.confirm('Удалить задачу «' + task.title + '»?')) {
      setTasks(list => removeTask(list, id));
      setNotice('Задача удалена.');
    }
  }

  return (
    <main>
      <header className="top">
        <div className="identity"><Icon name="book" /><h1>Мои задачи</h1></div>
        <button className="primary" onClick={() => openForm(null)}><Icon name="plus" />Новая задача</button>
      </header>
      <TaskStats stats={stats} />
      <TaskFilters filters={filters} categories={categories}
        onChange={next => { setFilters(next); setNotice(''); }} />
      {notice && <p className="notice" role="status">{notice}</p>}
      <TaskList tasks={visibleTasks} categories={categories}
        onToggle={id => { setTasks(list => toggleTask(list, id)); setNotice(''); }}
        onEdit={openForm} onDelete={remove} />
      {formOpen && <TaskForm key={editingId ?? 'new'} initialTask={editingTask}
        categories={categories} onSave={save} onCancel={() => setFormOpen(false)} />}
    </main>
  );
}
