import Sidebar from '../components/sidebar'
import { Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';

function Layout() {
  return (
    <div className="dashboard h-dvh w-dvw flex">
      <Sidebar />
      <main className="dashboard-main h-full w-[calc(100dvw-25%)] bg-[#9b6363]">
        <Outlet />
      </main>
      <ToastContainer/>
    </div>
  )
}

export default Layout

