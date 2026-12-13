import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, categories, ...actions }) {
  if (!tasks.length) return <p role="status">Список задач пуст</p>;

  return (
    <section aria-label="Список задач" className="list">
      <h2>Найдено задач · {tasks.length}</h2>
      <ul>
        {tasks.map(task => (
          <TaskItem key={task.id} task={task} {...actions}
            categoryName={categories.find(c => c.id === task.categoryId)?.name}
          />
        ))}
      </ul>
    </section>
  );
}
