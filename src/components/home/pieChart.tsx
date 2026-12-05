import PieChart from '../charts/pieChart.tsx'
import { FetchData } from '../../utils/fetchData.ts';
import { useEffect, useState } from 'react';
import Loader from '../loader.tsx';

const pieChart = () => {
    const [data, setData] = useState<any>([]);

    useEffect(() => {
        const fetchTrends = async () => {
            try {
                const res = await FetchData(
                    `bookings/totalBookings`
                );
                const result: any = []
                const d = await res.json();

                if (!d?.data || d?.data.length === 0) return
                for (let key in d.data[0]) {
                    if (key === 'bookings') continue
                    result.push({ header: key, total: d.data[0][key] })
                }
                if(res.ok) setData({ result, bookings: d.data[0].bookings });
            } catch (error) {
                console.error('Failed to fetch booking trends:', error);
            }
        };

        fetchTrends();
    }, []);


    return (
        <>
        {data && data.length !==0 ?
        <div className='h-18/20 w-full flex flex-col justify-center items-center bg-amber-900 text-amber-50'>
            <div className="header h-7 w-full px-2 flex justify-between items-center">
                <h1>Bookings Status Distribution</h1>
            </div>
            <div className="chart h-[calc(100%-28px)] w-full flex justify-around">
                <div className='w-1/2 h-full flex justify-center items-center'>
                    <div className="wrapper h-35 w-35">
                        {data && data.length !== 0 && <PieChart data={data.result} total={data.bookings} />}
                    </div>

                </div>
                <div className="part2 w-1/2 h-full flex justify-center items-center text-xs">
                    <ul className='w-full h-full flex flex-col gap-5 justify-center px-10 '>
                        <li className='flex gap-2 items-center'>
                            <div className="color h-4 w-4 bg-green-600 rounded-full" />
                            <p>Confirm Bookings</p>
                        </li>
                        <li className='flex gap-2 items-center'>
                            <div className="color h-4 w-4 bg-[#F59E0B] rounded-full" />
                            <p>Pending Bookings</p>
                        </li>
                        <li className='flex gap-2 items-center'>
                            <div className="color h-4 w-4 bg-[#3B82F6] rounded-full" />
                            <p>Cancelled Bookings </p>
                        </li>
                    </ul>
                </div>

            </div>
        </div>: <Loader text='Booking Status' textStyle='text-orange-400' loaderStyle={{color:'border-t-green-500'}} />}
        </>
    )
}

export default pieChart