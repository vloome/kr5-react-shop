export default function StatusPanel({ type = 'info', title, message, actionLabel, onAction }) {
  return (
    <section className={`status-panel status-panel--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {title && <h2>{title}</h2>}
      <p>{message}</p>
      {actionLabel && onAction && (
        <button className="button button--secondary" type="button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </section>
  );
}
