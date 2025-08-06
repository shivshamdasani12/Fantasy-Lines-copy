import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const displayName = user?.firstName && user?.lastName 
    ? `${user.firstName} ${user.lastName}`
    : user?.firstName 
    ? user.firstName
    : user?.email || 'User';

  return (
    <div>
      <button onClick={handleLogout}>Logout</button>
      <h1>Welcome, {displayName}</h1>
      {user && (
        <div>
          <p>Email: {user.email}</p>
          <p>First Name: {user.firstName || 'Not set'}</p>
          <p>Last Name: {user.lastName || 'Not set'}</p>
        </div>
      )}
    </div>
  )
}