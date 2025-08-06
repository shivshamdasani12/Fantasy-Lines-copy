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
      <h1>Welcome, {displayName}</h1>
      {/* <a href="/myleagues">Import Leagues</a>
      <button onClick={handleLogout}>Logout</button> */}
    </div>
  )
}