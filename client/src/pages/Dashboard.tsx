import { useAuth } from "../contexts/AuthContext";

export default function Dashboard() {
  const { user } = useAuth()

  const displayName = user?.firstName && user?.lastName 
    ? `${user.firstName} ${user.lastName}`
    : user?.firstName 
    ? user.firstName
    : user?.email || 'User';

  return (
    <div>
      <h1>Welcome, {displayName}</h1>
      <h2>Token Balance: {user?.tokenBalance}</h2>
    </div>
  )
}