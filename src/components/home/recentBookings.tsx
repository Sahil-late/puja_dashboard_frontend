import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { FetchData } from '../../utils/fetchData';
import Loader from '../loader';

const bookingTrends = () => {
    const navigate = useNavigate()
    const [data, setData] = useState([])
    useEffect(() => {
        async function fetchData() {
            try {
                const res = await FetchData('bookings/recentBookings')
                const bookings = await res.json()                                
                if(res.ok) setData(() => bookings)
            } catch (error) {
                console.error('Failed to fetch booking trends:', error);
            }
        }
        fetchData()
    }, [])

    

    return (
         <>
        {data && data.length !==0 ?
        <div className="h-18/20 w-full flex flex-col bg-gray-700 rounded-xl border border-gray-200 overflow-hidden ">
            <div className="h-9 shrink-0 w-full px-3 flex justify-between items-center border-b border-gray-100">
                <h1 className="text-xs font-semibold text-gray-100 flex items-center gap-2">
                    <span className="text-orange-500">☷</span>
                    Recent Bookings
                </h1>

                <button onClick={()=> navigate('bookings')} className="text-xs text-orange-600 font-medium hover:text-orange-700">
                    View All →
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
                        </tr>
                    </thead>

                    <tbody>
                        {data && data.length !==0 && data.map((booking:any) => (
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
                                    {booking.date}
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
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
          : <Loader text='Recent Bookings' textStyle='text-red-300' loaderStyle={{color:'border-t-red-500'}}/>}
        </>
    );
};

export default bookingTrends;