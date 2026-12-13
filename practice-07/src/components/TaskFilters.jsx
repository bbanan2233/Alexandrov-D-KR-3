import { useState } from 'react';
import { createInitialFilters } from '../variant.js';
import Icon from './Icon.jsx';

const statuses = [['', 'Все'], ['false', 'В работе'], ['true', 'Завершенные']];

export default function TaskFilters({ filters, categories, onChange }) {
  const [expanded, setExpanded] = useState(false);
  const update = e => onChange({ ...filters, [e.target.name]: e.target.value });
  const count = [filters.priority, filters.categoryId].filter(Boolean).length;
  return <section aria-label="Фильтры">
    <div className="bar">
      <div className="tabs" role="group" aria-label="Статус">
        {statuses.map(([value, name]) =>
          <button key={value} aria-pressed={filters.completed === value}
            onClick={() => onChange({ ...filters, completed: value })}>
            {name}
          </button>
        )}
      </div>
      <label className="search"><Icon name="search" />
        <input type="search" aria-label="Поиск по названию" placeholder="Поиск задач"
          name="q" value={filters.q} onChange={update} />
      </label>
      <button className="outline" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        <Icon name="filter" />Фильтры{count > 0 && ' (' + count + ')'}
      </button>
    </div>
    {expanded && <div className="extra">
      <label>Приоритет
        <select name="priority" value={filters.priority} onChange={update}>
          <option value="">Все</option><option value="high">Высокий</option>
          <option value="medium">Средний</option><option value="low">Низкий</option>
        </select>
      </label>
      <label>Категория
        <select name="categoryId" value={filters.categoryId} onChange={update}>
          <option value="">Все</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <button className="outline" onClick={() => onChange(createInitialFilters())}>Сбросить фильтры</button>
    </div>}
  </section>;
}
