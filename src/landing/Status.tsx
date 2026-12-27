export function Status({ label, live }: { label: string; live?: boolean }) {
  return (
    <span className={`status${live ? ' status--live' : ''}`}>
      <span className="status__dot" aria-hidden="true" />
      {label}
    </span>
  );
}
