import { useLocation, useNavigate } from 'react-router-dom';

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  return (
    <nav className="bottom-nav invite-bottom-nav">
      <button
        className={`nav-item ${isHome ? 'active' : ''}`}
        onClick={() => navigate('/')}
      >
        <span className="nav-icon">💌</span>
        <span className="nav-label">请帖</span>
      </button>
      <button
        className={`nav-item ${!isHome ? 'active' : ''}`}
        onClick={() => navigate('/detail')}
      >
        <span className="nav-icon">💍</span>
        <span className="nav-label">详情</span>
      </button>
    </nav>
  );
}
