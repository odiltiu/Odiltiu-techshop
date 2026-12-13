export default function LoadingState({ text = 'Yuklanmoqda...' }) {
  return (
    <div className="shop-state">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  );
}
