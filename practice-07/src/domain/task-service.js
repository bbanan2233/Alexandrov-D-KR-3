export function validateTaskDraft(draft, categories) {
  const title = typeof draft.title === 'string' ? draft.title.trim() : '';
  const priority = draft.priority;
  const raw = String(draft.categoryId);
  const categoryId = /^[1-9]\d*$/.test(raw) ? Number(raw) : null;
  const errors = {};
  if (!title || title.length > 100) errors.title = 'Введите от 1 до 100 символов.';
  if (!['low', 'medium', 'high'].includes(priority)) errors.priority = 'Выберите приоритет.';
  if (!categories.some(c => c.id === categoryId)) errors.categoryId = 'Выберите категорию.';
  return { valid: !Object.keys(errors).length, value: { title, priority, categoryId }, errors };
}

export function selectTasks(tasks, filters) {
  const { completed, priority, categoryId, q } = filters;
  const search = q.trim().toLowerCase();
  return tasks.filter(task =>
    (completed === '' || task.completed === (completed === 'true')) &&
    (!priority || task.priority === priority) &&
    (!categoryId || task.categoryId === Number(categoryId)) &&
    task.title.toLowerCase().includes(search)
  );
}

export function getTaskStats(tasks) {
  const completed = tasks.filter(task => task.completed).length;
  return { total: tasks.length, completed, active: tasks.length - completed };
}

export function addTask(tasks, value, id) {
  if (!Number.isSafeInteger(id) || id < 1 || tasks.some(task => task.id === id)) {
    throw new Error('Для новой задачи нужен уникальный положительный id.');
  }
  return [...tasks, { ...value, id, completed: false }];
}

export function updateTask(tasks, id, { title, priority, categoryId }) {
  return tasks.map(task => task.id === id
    ? { ...task, title, priority, categoryId }
    : task);
}

export function toggleTask(tasks, id) {
  return tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
}

export function removeTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}
