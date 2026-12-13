import { useEffect, useRef, useState } from 'react';

export function useTaskData({ api, filters }) {
  const [snapshot, setSnapshot] = useState({ tasks: [], categories: [], meta: { total: 0 } });
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const [revision, setRevision] = useState(0);
  const isLoading = status === 'loading';
  const { tasks } = snapshot;

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      setStatus('loading');
      setError(null);
      try {
        const data = await api.loadInitialData(filters, { signal });
        if (signal.aborted) return;
        setSnapshot(data);
        setStatus('ready');
      } catch (reason) {
        if (signal.aborted) return;
        setError(reason);
        setStatus('error');
      }
    }

    load();
    return () => controller.abort();
  }, [api, filters, revision]);

  // Диагностика КР3 включается в dev-режиме параметром ?trace=1.
  const lastLog = useRef('');
  useEffect(() => {
    if (!import.meta.env?.DEV || new URLSearchParams(location.search).get('trace') !== '1') return;
    const state = [isLoading, tasks.length].join('/');
    if (lastLog.current === state) return;
    lastLog.current = state;
    console.log(isLoading, tasks.length);
  }, [isLoading, tasks.length]);

  const [mutationError, setMutationError] = useState(null);
  const [pending, setPending] = useState(false);
  const writing = useRef(null);
  const refresh = () => setRevision(number => number + 1);

  useEffect(() => () => writing.current?.abort(), []);

  async function mutate(send) {
    if (writing.current) return false;
    const controller = new AbortController();
    writing.current = controller;
    setMutationError(null);
    setPending(true);
    try {
      await send({ signal: controller.signal });
      if (controller.signal.aborted) return false;
      refresh();
      return true;
    } catch (reason) {
      if (!controller.signal.aborted) setMutationError(reason);
      return false;
    } finally {
      writing.current = null;
      if (!controller.signal.aborted) setPending(false);
    }
  }

  return {
    snapshot, tasks, status, isLoading, error, mutationError, pending, refresh,
    saveTask: (id, value) => mutate(options => id === null
      ? api.createTask(value, options)
      : api.updateTask(id, value, options)),
    toggleTask: task => mutate(options => api.setTaskCompleted(task.id, !task.completed, options)),
    deleteTask: id => mutate(options => api.deleteTask(id, options)),
    resetData: () => mutate(options => api.resetDemoData(options)),
  };
}
