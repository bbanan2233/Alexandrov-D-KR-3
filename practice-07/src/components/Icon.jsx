const paths = {
  book: 'M6 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1h-2M9 3h6M8 11l3 3 6-6',
  plus: 'M12 5v14M5 12h14',
  search: 'M16.5 16.5L21 21M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0',
  filter: 'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  check: 'M5 12l4 4L19 6',
  edit: 'M4 20l5-1 12-12-4-4L5 15zM14 6l4 4',
  trash: 'M3 6h18M9 6V3h6v3m-10 0 1 14h12l1-14m-9 4v6m4-6v6',
};
export default function Icon({name}) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]} />
  </svg>;
}
