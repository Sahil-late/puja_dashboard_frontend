import { useEffect, useState } from 'react'
import { FetchData } from '../utils/fetchData'
import Loader from '../components/loader'
import ToastAlert from '../utils/toastAlert'

const bookings = () => {
    const [data, setData] = useState([])
    const [copy, setCopy] = useState([])
    const [search, setSearch] = useState('')
    const [booking, setBooking] = useState<any>(null)
    const [status, setStatus] = useState<string | null>(null)

    async function fetchData() {
        try {
            const res = await FetchData('bookings/allBookings')
            const bookings = await res.json()
            if (res.ok) {
                setData(() => bookings)
                setCopy(() => bookings)
            }
        } catch (error) {
            console.error('Failed to fetch booking trends:', error);
        }
    }
    const exportCSV = async () => {
        const res = await FetchData('csv/bookings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (!res.ok) {
            throw new Error('CSV export failed');
        }

        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'bookings.csv';
        link.click();
        window.URL.revokeObjectURL(url);
    };

    useEffect(() => {
        fetchData()
    }, [])


    const handleBookingData = (bookingData: any) => {
        setBooking(() => bookingData)
    }

    const searchBy = (item: string) => {
        const d = copy.filter((booking: { id: string, devotee: string, puja: String, status: string, amount: number }) =>
            booking.id.toLowerCase().includes(item.toLowerCase()) ||
            booking.devotee.toLowerCase().includes(item.toLowerCase()) ||
            booking.puja.toLowerCase().includes(item.toLowerCase()) ||
            booking.status.toLowerCase().includes(item.toLowerCase()) ||
            booking.amount.toString().includes(item)
        );
        setData(() => {
            if (d.length === 0) return copy
            return d
        })
    }

    const updateStatus = async () => {
        try {
            const res = await FetchData(`booking/update?id=${booking.id}&status=${status}`)
            if (res.ok) {
                fetchData()
            }
            const data = await res.json()
            let msg = data.msg
            if (typeof data === 'string') msg = data
            if (res.ok) ToastAlert({ msg, autoClose: 1000, theme: 'dark', type: 'success' })
            else ToastAlert({ msg, autoClose: 1000, theme: 'dark', type: 'warning' })
        } catch (error: any) {
            ToastAlert({ msg: error, autoClose: 1000, theme: 'dark', type: 'error' })
        }
    }


    return (
        <>
            {data && data.length !== 0 ?
                <div className='h-full w-full flex justify-center items-center'>
                    <div className="wrapper w-19/20 h-39/40 ">
                        <div className="part1 h-2/10 w-full flex flex-col justify-evenly items-center ">
                            <div className="search w-full  flex flex-col gap-2">
                                <input onKeyDown={(e) => { if (e.key === 'Enter') searchBy(search) }} value={search} onChange={(e) => setSearch(e.target.value)} className='outline-0 px-2 bg-amber-500 rounded placeholder:text-sm' type="text" placeholder='search by Booking Id, Devotee' />
                                <button onClick={() => searchBy(search)} className='border rounded-2xl bg-amber-800 text-gray-300 cursor-pointer'>search</button>
                            </div>
                            <div className="heading w-full">
                                <h1 className='font-bold text-amber-200'>
                                    All Bookings
                                </h1>
                                <p className='text-red-500'>View and manage all puja bookings</p>
                            </div>
                        </div>
                        <div className="part2 h-8/10 w-full">
                            <div className="h-10/20 w-full flex flex-col bg-gray-700 rounded-xl border border-gray-200 overflow-hidden ">
                                <div className="h-9 shrink-0 w-full px-3 flex justify-between items-center border-b border-gray-100">
                                    <h1 className="text-sm font-semibold text-gray-100 flex items-center gap-2">
                                        <span className="text-orange-500">☷</span>
                                        All Bookings
                                    </h1>
                                    <button onClick={exportCSV} className='px-2 text-sm border bg-amber-300 rounded-2xl text-red-600 border-gray-600 cursor-pointer' >
                                        Export CSV
                                    </button>
                                </div>

                                <div className="flex-1 w-full overflow-x-auto ">
                                    <table className="w-full text-xs text-left whitespace-nowrap text-[9px]">
                                        <thead className="bg-gray-50 text-gray-700 ">
                                            <tr>
                                                <th className="px-3 py-2 font-semibold">Booking ID</th>
                                                <th className="px-3 py-2 font-semibold">Devotee</th>
                                                <th className="px-3 py-2 font-semibold">Puja</th>
                                                <th className="px-3 py-2 font-semibold">Date</th>
                                                <th className="px-3 py-2 font-semibold">Amount</th>
                                                <th className="px-3 py-2 font-semibold">Status</th>
                                                <th className="px-3 py-2 font-semibold">Edit</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {(data && data.length !== 0) && data.map((booking: any) => (
                                                <tr
                                                    key={booking.id}
                                                    className="border-b border-gray-100 hover:bg-gray-900 transition-colors"
                                                >
                                                    <td className="px-3 py-2 font-medium text-orange-600">
                                                        {booking.id}
                                                    </td>

                                                    <td className="px-3 py-2 text-gray-100">
                                                        {booking.devotee}
                                                    </td>

                                                    <td className="px-3 py-2 text-gray-300">
                                                        {booking.puja}
                                                    </td>

                                                    <td className="px-3 py-2 text-green-100">
                                                        {(booking.date).split('T')[0]}
                                                    </td>

                                                    <td className="px-3 py-2 font-medium text-pink-400">
                                                        {booking.amount}
                                                    </td>

                                                    <td className="px-3 py-2">
                                                        <span
                                                            className={`px-2 py-1 rounded-full text-[10px] font-medium ${booking.status === "confirmed"
                                                                ? "bg-green-100 text-green-700"
                                                                : booking.status === "pending"
                                                                    ? "bg-orange-100 text-orange-700"
                                                                    : "bg-purple-100 text-purple-700"
                                                                }`}
                                                        >
                                                            {booking.status === "confirmed" && "● "}
                                                            {booking.status === "pending" && "● "}
                                                            {booking.status === "cancelled" && "❌ "}
                                                            {booking.status}
                                                        </span>
                                                    </td>
                                                    <td className='px-3 py-2 cursor-pointer'>
                                                        <span onClick={() => handleBookingData(booking)} className='bg-amber-800 p-1 rounded-full'>👀</span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                            </div>

                            <div className="details h-1/2 w-full p-2 text-xs sm:text-md flex justify-center items-center">
                                {booking ? <div className='h-full w-full '>
                                    <div className="upper w-full h-8/10 flex flex-col justify-around text-gray-100 bg-gray-900">
                                        <div className="sec1 flex justify-around items-center">
                                            <div className="id">
                                                <p className='text-amber-400'>Booking ID</p>
                                                <h1 className='text-xl'>{booking?.id}</h1>
                                            </div>
                                            <div className={`status px-2 py-1 rounded-full text-[10px] font-medium ${booking.status === "confirmed"
                                                ? "bg-green-100 text-green-700"
                                                : booking.status === "pending"
                                                    ? "bg-orange-100 text-orange-700"
                                                    : "bg-purple-100 text-purple-700"
                                                }`}>
                                                {booking.status}
                                            </div>
                                        </div>
                                        <div className="sec2 flex justify-center gap-20 items-center">
                                            <div className="devotee">
                                                <p>Devotee Name</p>

                                            </div>
                                            <div >
                                                {booking.devotee}
                                            </div>

                                        </div>
                                        <div className="sec2 flex justify-center gap-20 items-center">
                                            <div className="devotee">
                                                <p>Date</p>

                                            </div>
                                            <div >
                                                {booking.date.split('T')[0]}
                                            </div>

                                        </div>
                                        <div className="sec2 flex justify-center gap-20 items-center">
                                            <div className="devotee">
                                                <p>Amount</p>

                                            </div>
                                            <div >
                                                {booking.amount}
                                            </div>

                                        </div>
                                        <div className="sec2 flex justify-center gap-20 items-center">
                                            <div className="devotee">
                                                <p>Puja</p>

                                            </div>
                                            <div >
                                                {booking.puja}
                                            </div>

                                        </div>
                                    </div>


                                    <div className="lowwer h-2/10 flex flex-col justify-around px-2 bg-amber-800">
                                        <div className="status">
                                            Status Update
                                        </div>
                                        <div className="updateStatus flex justify-between">
                                            {["pending", "confirmed", "cancelled"].map(item => (
                                                <div key={item} className="statuses flex gap-2 items-center">
                                                    <label htmlFor={item} className='cursor-pointer'>{item}</label>
                                                    <input
                                                        type="radio"
                                                        name="status"
                                                        value={item}
                                                        id={item}
                                                        checked={status === item}
                                                        onChange={(e) => setStatus(e.currentTarget.value)}
                                                    />
                                                </div>
                                            ))}
                                            <button onClick={updateStatus} className='bg-blue-400 p-1 px-2 text-amber-400 rounded-2xl cursor-pointer'>
                                                Update Status
                                            </button>
                                        </div>
                                    </div>

                                </div> :
                                    <div className="space text-amber-200 text-2xl uppercase">
                                        space for edit booking...
                                    </div>
                                }
                            </div>
                        </div>
                    </div>
                </div>
                : <Loader text='Recent Bookings' textStyle='text-red-300' loaderStyle={{ color: 'border-t-red-500' }} />}
        </>
    )
}

export default bookings