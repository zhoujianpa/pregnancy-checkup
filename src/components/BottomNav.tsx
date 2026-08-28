import { useLocation, useNavigate } from 'react-router-dom';

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  return (
    <nav className="bottom-nav">
      <button
        className={`nav-item ${isHome ? 'active' : ''}`}
        onClick={() => navigate('/')}
      >
        <span className="nav-icon">🏠</span>
        <span className="nav-label">首页</span>
      </button>
      <button
        className={`nav-item ${!isHome ? 'active' : ''}`}
        onClick={() => {
          if (!isHome) return;
          navigate('/hospital/suzhou-maternal');
        }}
      >
        <span className="nav-icon">🏥</span>
        <span className="nav-label">产检信息</span>
      </button>
    </nav>
  );
}