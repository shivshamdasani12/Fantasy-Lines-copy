import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Landing from './pages/Landing'
import Signup from './pages/Signup'
import Login from './pages/Login'
import ProtectedLayout from './components/ProtectedLayout'
import MyLeague from './pages/MyLeague'
import LiveBets from './pages/LiveBets'

function App() {
  return (
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes*/}

        <Route element={<ProtectedLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/myleagues" element={<MyLeague />} />
          <Route path="/livebets" element={<LiveBets/>} />
        </Route>
      </Routes>
  )
}

export default App