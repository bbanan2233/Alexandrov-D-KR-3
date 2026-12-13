export default function TaskStats({ stats }) {
  return <div className="stats" aria-label="Статистика всех задач">
    <span>Всего <b>{stats.total}</b></span>
    <span>В работе <b>{stats.active}</b></span>
    <span>Завершено <b>{stats.completed}</b></span>
  </div>;
}
