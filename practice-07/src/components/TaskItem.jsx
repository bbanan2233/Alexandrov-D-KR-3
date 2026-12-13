import Icon from './Icon.jsx';
const priorities = { low: 'Низкий', medium: 'Средний', high: 'Высокий' };

export default function TaskItem({task, categoryName, onToggle, onEdit, onDelete}) {
  const {id, title, completed, priority} = task;
  return <li>
    <button className="check" role="checkbox" aria-checked={completed}
      aria-label={'Статус задачи «' + title + '»'} onClick={() => onToggle(id)}>
      {completed && <Icon name="check" />}
    </button>
    <strong>{title}</strong>
    <span className="category">{categoryName}</span>
    <span className={'priority ' + priority} title="Приоритет">{priorities[priority]}</span>
    <span className={completed ? 'done' : 'active'}>{completed ? 'Выполнена' : 'В работе'}</span>
    <div className="actions">
      <button aria-label={'Изменить «' + title + '»'} title="Изменить" onClick={() => onEdit(id)}><Icon name="edit" /></button>
      <button aria-label={'Удалить «' + title + '»'} title="Удалить" onClick={() => onDelete(id)}><Icon name="trash" /></button>
    </div>
  </li>;
}
