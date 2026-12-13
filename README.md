# Alexandrov-D-KR-3

**Контрольная работа № 3 по ТИП** · Александров Дмитрий Иванович · ЭФБО-16-25

[Отчёт Word](report/КР3_ЭФБО-16-25_АлександровДИ.docx) · [Скриншоты и вывод запросов](evidence/) · [Проверка в GitHub Actions](https://github.com/bbanan2233/Alexandrov-D-KR-3/actions/runs/49131863983)

Список из 12 задач используется в трёх проектах. В ПР7 React фильтрует данные в памяти браузера. В ПР8 задачи приходят с учебного API. В ПР9 сервер на Node.js и Express обрабатывает запросы GET и POST.

## Порядок запуска

Нужны Node.js 24 и npm. Команды выполняются в корне проекта. При первом запуске `npm run setup` устанавливает зависимости всех трёх практик из файлов `package-lock.json`.

```sh
npm run setup
npm start
```

После появления адресов в терминале можно открыть страницы из таблицы. Для повторного запуска достаточно `npm start`. Остановка всех процессов выполняется сочетанием Ctrl+C.

| Задание | Адрес | Результат проверки |
| --- | --- | --- |
| 1 · Фильтрация | [ПР7](http://localhost:5173/) | Фильтр «Завершенные» выделен синим. В списке пять записей. Поиск по несуществующему названию даёт текст «Список задач пуст». |
| 2 · Загрузка | [ПР8](http://localhost:5174/?trace=1) | Вкладка Console в DevTools после перезагрузки страницы содержит `true 0` и `false 12`. Сообщения хука можно отобрать фильтром `url:useTaskData.js`. |
| 3 · Отбор на сервере | [ПР9](http://localhost:5505/) | Кнопка «Отправить» при выбранном GET отправляет `/api/tasks?completed=true`. Ответ содержит статус 200 и массив из пяти записей. |
| 4 · Проверка названия | [ПР9](http://localhost:5505/) | При выборе POST в поле тела запроса подставляется `{"title": "   "}`. После отправки сервер возвращает 400 и описание ошибки в `error.details.title`. |

У учебного API ПР8 порт 5506, у сервера КР3 порт 5505. Они работают одновременно. Серверы хранят изменения в памяти до перезапуска.

## Исходный код и проверки

- [ПР7](practice-07/) · [App.jsx](practice-07/src/App.jsx), [TaskFilters](practice-07/src/components/TaskFilters.jsx), [TaskList](practice-07/src/components/TaskList.jsx) и [функция отбора](practice-07/src/domain/task-service.js).
- [ПР8](practice-08/) · [useTaskData](practice-08/src/hooks/useTaskData.js), [модуль запросов к API](practice-08/src/task-api.js) и [HTTP-клиент](practice-08/src/api-client.js).
- [ПР9](practice-09/) · [маршруты](practice-09/src/routes.js), [фильтрация](practice-09/src/task-service.js), [валидация](practice-09/src/validation.js) и [страница отправки запросов](practice-09/public/).

`npm test` запускает 179 проверок. В ПР7 их 28, в ПР8 — 52, в ПР9 — 99. `npm run build` собирает оба приложения React. Команды для раздельного запуска приведены в README каждой практики.

Проекты основаны на [заготовках курса ТИП](https://github.com/dmgimatdinov/TIP-JS/tree/0f43c218c363131c0b8ebed235873612f7bf803d/practices). Набор данных совпадает с [ПР6 из КР2](https://github.com/bbanan2233/Alexandrov-Dmitriy-EFBO-16-25/blob/9b6c5a442db9f69408bf2e4088b75409613952b8/practice-06/api/data.js).
