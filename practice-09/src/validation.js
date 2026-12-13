import { ApiError } from './errors.js';

const priorities = ['low', 'medium', 'high'];

export function parsePositiveId(raw) {
  if (typeof raw !== 'string' || !/^[1-9]\d*$/.test(raw)) return null;
  const id = Number(raw);
  return Number.isSafeInteger(id) ? id : null;
}

function invalid(field) {
  throw new ApiError(400, 'INVALID_QUERY', 'Неверный параметр запроса.', { field });
}

function parseCompleted(raw) {
  if (raw === null) return null;
  if (raw !== 'true' && raw !== 'false') invalid('completed');
  return raw === 'true';
}

export function parseFilters(params) {
  const allowed = ['completed', 'priority', 'categoryId', 'q'];
  for (const key of params.keys()) {
    if (!allowed.includes(key) || params.getAll(key).length !== 1) invalid(key);
  }

  const completed = parseCompleted(params.get('completed'));
  const priority = params.get('priority');
  if (priority !== null && !priorities.includes(priority)) invalid('priority');
  const categoryId = parsePositiveId(params.get('categoryId'));
  if (params.has('categoryId') && categoryId === null) invalid('categoryId');
  const q = (params.get('q') ?? '').trim();
  if (q.length > 100) invalid('q');
  return { completed, priority, categoryId, q };
}

export function validateTaskDraft(draft, categories) {
  const errors = {};
  const title = typeof draft?.title === 'string' ? draft.title.trim() : '';
  if (!title) errors.title = 'Введите название задачи.';
  else if (title.length > 100) errors.title = 'Допустимо до 100 символов.';

  const { priority = 'medium', categoryId = 1 } = draft ?? {};
  if (!priorities.includes(priority)) errors.priority = 'Неизвестный приоритет.';
  if (!categories.some(c => c.id === categoryId)) {
    errors.categoryId = 'Категория не найдена.';
  }
  return { errors, value: { title, priority, categoryId } };
}
