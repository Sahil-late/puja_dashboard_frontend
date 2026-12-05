import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import ToastAlert from '../utils/toastAlert'
import { FetchData } from '../utils/fetchData'


const pages = [
    {
        icon: '🏠'
        ,
        content: 'Dashboard',
        path: '/dashboard'
    }, {
        icon: '📅',
        content: 'All Bookings',
        path: '/dashboard/bookings'
    }, {
        icon: '🪷',
        content: 'Puja Management',
        path: '/dashboard/management'
    }, {
        icon: '👥',
        content: 'Devotees',
        path: '/dashboard/devotees'
    }, {
        icon: '📊',
        content: 'Payments',
        path: '/dashboard/payments'
    }, {
        icon: '⚙️',
        content: 'Settings',
        path: '/dashboard/settings'
    }
]

const sidebar = () => {
    const navigate = useNavigate()
    const { pathname } = useLocation()

    const [selected, SetSelected] = useState(pathname)

    const handleLogout = async () => {
        try {
            const res = await FetchData('admin/logout', {
                credentials: 'include',
                method: 'get'
            });

            const data = await res.json();

            if (!res.ok) {
                return ToastAlert({
                    msg: data.msg || 'Logout failed',
                    autoClose: 1500,
                    theme: 'auto',
                    type: 'error'
                });
            }

            ToastAlert({
                msg: data.msg || 'Logged out successfully',
                autoClose: 1500,
                theme: 'auto',
                type: 'success'
            });

            window.location.href = '/';

        } catch (error) {
            console.error('Logout error:', error);
        }
    };
    useEffect(() => {
        SetSelected(pathname)
    }, [pathname])


    return (
        <aside className="sidebar w-1/4 h-full flex flex-col justify-between bg-[#aa85148c]  text-[rgb(26,24,24)]">
            <div className="section1 h-1/5 flex flex-col justify-evenly ">
                <div className="logoWrapper h-full w-full flex justify-center items-center">
                    <img className='drop-shadow-[0px_0px_3px_white] logo' width={80} height={80} src="/logo_icon.png" loading='lazy' alt="logo" />
                </div>
            </div>

            <div className="section2 h-2/5 text-[12px] font-medium font-serif flex flex-col ">
                <ul className='flex flex-col gap-2 items-center'>
                    {pages.map((page, index) => (
                        <li onClick={() => {
                            SetSelected(page.path);
                            navigate(page.path)
                        }} key={index} className={`w-19/20 flex gap-2 p-1 py-2 rounded-lg border border-amber-200 cursor-pointer ${selected === page.path ? 'bg-amber-600 border-black text-amber-50' : ''}`}>
                            <div className="icon">
                                {page.icon}
                            </div>
                            <div className="sections">
                                {page.content}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="section h-4/10 flex flex-col justify-around">
                <div className="extraspace h-2/3 flex justify-center">
                    <img className='bg-contain bg-no-repeat h-full' src="/trishul.png" loading='lazy' alt="trishul" />
                </div>
                <button onClick={handleLogout} className='flex gap-2 items-center justify-center hover:text-amber-800 cursor-pointer'>
                    <img className='h-2/3' src="/logout.png" loading='lazy' alt="logout" />
                    <div>Logout</div>
                </button>
            </div>

        </aside>
    )
}

export default sidebar