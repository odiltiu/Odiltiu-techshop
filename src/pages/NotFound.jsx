import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="state-box">
      <h1>404</h1>
      <p>Sahifa topilmadi</p>
      <Link to="/" className="btn btn-primary">Bosh sahifaga qaytish</Link>
    </div>
  );
}
