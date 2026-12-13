import { useState } from 'react';
import { validateTaskDraft } from '../domain/task-service.js';

export default function TaskForm({ categories, initialTask, onSave, onCancel }) {
  const [draft, setDraft] = useState({
    title: initialTask?.title ?? '',
    priority: initialTask?.priority ?? 'medium',
    categoryId: String(initialTask?.categoryId ?? categories[0].id),
  });
  const [errors, setErrors] = useState({});
  const change = e => setDraft({ ...draft, [e.target.name]: e.target.value });
  function submit(e) {
    e.preventDefault();
    const result = validateTaskDraft(draft, categories);
    if (!result.valid) return setErrors(result.errors);
    if (!onSave(result.value)) setErrors({ submit: 'Задача не найдена.' });
  }
  return <dialog ref={node => { if (node && !node.open) node.showModal(); }}
    onCancel={onCancel} aria-labelledby="formTitle">
    <h2 id="formTitle">{initialTask ? 'Изменить задачу' : 'Новая задача'}</h2>
    <form onSubmit={submit} noValidate>
      <label>Название<input name="title" value={draft.title} onChange={change}
        aria-invalid={!!errors.title} required /></label>
      <label>Категория<select name="categoryId" value={draft.categoryId} onChange={change}>
        {categories.map(c => <option value={c.id} key={c.id}>{c.name}</option>)}
      </select></label>
      <label>Приоритет<select name="priority" value={draft.priority} onChange={change}>
        <option value="high">Высокий</option><option value="medium">Средний</option><option value="low">Низкий</option>
      </select></label>
      {Object.entries(errors).map(([field, text]) => <p role="alert" key={field}>{text}</p>)}
      <div className="actions"><button type="button" className="outline" onClick={onCancel}>Отмена</button>
        <button className="primary" type="submit">Сохранить</button></div>
    </form>
  </dialog>;
}
