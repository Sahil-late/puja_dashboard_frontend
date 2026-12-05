import { FetchData } from '../../utils/fetchData';
import { useEffect, useState } from 'react';
import AreaChart from '../charts/areaChart';
import Loader from '../loader';

const BookingTrends = () => {

    const [days, setDays] = useState(7);
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchTrends = async () => {
            try {
                const res = await FetchData(
                    `bookings?days=${days}`
                );
                const result = await res.json();
                if (res.ok) setData(result);
            } catch (error) {
                console.error('Failed to fetch booking trends:', error);
            }
        };

        fetchTrends();
    }, [days]);

    return <>
        {
            data && data.length !== 0 ?
                <div className="h-18/20 w-full flex flex-col justify-center items-center bg-amber-200">

                    {/* Header */}
                    < div className="h-7 shrink-0 w-full px-2 flex justify-between items-center" >
                        <h1 className="font-semibold text-sm">
                            Booking Trends
                        </h1>

                        <select
                            className="text-xs border border-amber-600 rounded-md px-2 py-1 outline-none"
                            value={days}
                            onChange={(e) => setDays(Number(e.target.value))}
                        >
                            <option value={7}>Last 7 Days</option>
                            <option value={15}>Last 15 Days</option>
                            <option value={30}>Last 30 Days</option>
                            <option value={45}>Last 45 Days</option>
                            <option value={60}>Last 60 Days</option>
                            <option value={90}>Last 90 Days</option>
                        </select>
                    </div >

                    {/* Chart */}
                    < div className="chart h-[calc(100%-28px)] w-full" >
                        {data && <AreaChart data={data} />}
                    </div >
                </div >
                : <Loader text='Booking Trends' textStyle='text-red-200/50' loaderStyle={{ color: 'border-t-pink-400' }} />}

    </>

};

export default BookingTrends;
