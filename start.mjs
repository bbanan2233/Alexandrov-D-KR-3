import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const folder = number => fileURLToPath(new URL('./practice-0' + number + '/', import.meta.url));
const vite = 'node_modules/vite/bin/vite.js';
const commands = [
  [7, vite, '--host', '127.0.0.1'],
  [8, 'api/server.mjs', '5506'],
  [8, vite, '--host', '127.0.0.1'],
  [9, 'src/server.js', '5505'],
];
for (const n of [7, 8, 9]) {
  if (!existsSync(folder(n) + 'node_modules')) {
    console.error('Установите зависимости в корне проекта командой npm run setup.');
    process.exit(1);
  }
}

const children = [];
let stopping = false;
function shutdown(code) {
  if (stopping) return;
  stopping = true;
  process.exitCode = code;
  for (const child of children) {
    if (child.exitCode === null && !child.killed) child.kill();
  }
}
process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

for (const [n, ...args] of commands) {
  const child = spawn(process.execPath, args, {
    cwd: folder(n), stdio: ['ignore', 'inherit', 'inherit'],
  });
  children.push(child);
  child.on('error', error => { console.error(error.message); shutdown(1); });
  child.on('exit', (code, signal) => {
    if (!stopping) shutdown(signal === 'SIGINT' ? 0 : (code || 1));
  });
}
console.log('ПР7      http://localhost:5173/');
console.log('ПР8      http://localhost:5174/?trace=1');
console.log('ПР9      http://localhost:5505/');
console.log('Остановка всех процессов — Ctrl+C.');
