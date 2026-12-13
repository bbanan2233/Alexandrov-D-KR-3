const get = id => document.getElementById(id);
const form = document.querySelector('form');
const section = document.querySelector('section');
const method = get('method');

function choose() {
  const post = method.value === 'POST';
  get('url').value = location.origin + '/api/tasks' + (post ? '' : '?completed=true');
  get('payload').hidden = !post;
  section.hidden = true;
}

function formatJson(data) {
  if (!Array.isArray(data) || !data.length) return JSON.stringify(data, null, 2);
  // Компактная запись без пропуска полей. Значения кодируются через JSON.stringify.
  const lines = data.map(task => {
    const fields = Object.entries(task).map(([name, value]) =>
      JSON.stringify(name) + ': ' + JSON.stringify(value));
    return '  { ' + fields.slice(0, 2).join(', ') + ',\n    ' + fields.slice(2).join(', ') + ' }';
  });
  return '[\n' + lines.join(',\n') + '\n]';
}

method.addEventListener('change', choose);
choose();
form.addEventListener('submit', async event => {
  event.preventDefault();
  const status = get('status');
  section.hidden = true;
  const button = form.querySelector('button');
  button.disabled = true;
  try {
    const url = new URL(get('url').value);
    if (url.origin !== location.origin || url.pathname !== '/api/tasks') {
      throw new Error('Для этой проверки нужен адрес /api/tasks на текущем сервере.');
    }
    const options = { method: method.value, headers: { Accept: 'application/json' } };
    if (method.value === 'POST') {
      options.headers['Content-Type'] = 'application/json';
      options.body = get('body').value;
    }
    const response = await fetch(url, options);
    status.textContent = response.status + ' ' + response.statusText;
    status.classList.toggle('bad', !response.ok);
    get('format').textContent = response.headers.get('content-type');
    get('result').textContent = formatJson(await response.json());
  } catch (error) {
    status.className = 'bad';
    status.textContent = 'Ошибка запроса';
    get('format').textContent = '';
    get('result').textContent = error.message;
  } finally {
    button.disabled = false;
    section.hidden = false;
  }
});
