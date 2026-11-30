import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/home'
import Bookings from './pages/bookings'
import Management from './pages/management'
import Devotees from './pages/devotees'
import Reports from './pages/payments'
import Settings from './pages/settings'
import Login from './pages/login'
import Layout from './pages/Layout'
import './App.css'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Layout />} >
           <Route index element={<Dashboard/>}/>
            <Route path="bookings" element={<Bookings/>}/>
           <Route path="management" element={<Management/>}/>
           <Route path="devotees" element={<Devotees/>}/>
           <Route path="payments" element={<Reports/>}/>
           <Route path="settings" element={<Settings/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
