import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
      <Link to="/dashboard" style={{ marginRight: '1rem' }}>Dashboard</Link>
      <Link to="/myleagues" style={{ marginRight: '1rem' }}>My Leagues</Link>
      <Link to="/livebets" style={{ marginRight: '1rem' }}>Live Bets</Link>
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
}
