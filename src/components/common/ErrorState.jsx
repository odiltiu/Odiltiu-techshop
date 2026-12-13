export default function ErrorState({ message, onRetry, children }) {
  return (
    <div className="shop-state">
      <p>⚠️ {message}</p>
      {onRetry && <button type="button" className="btn btn-primary" onClick={onRetry}>Qayta urinish</button>}
      {children}
    </div>
  );
}
