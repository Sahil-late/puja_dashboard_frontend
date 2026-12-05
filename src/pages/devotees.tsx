import { useEffect, useState } from 'react'
import { FetchData } from '../utils/fetchData'
import Loader from '../components/loader'
const devotee = () => {
  const [data, setData] = useState([])
  async function fetchData() {
    try {
      const res = await FetchData('bookings/allDevotees')
      const devotess = await res.json()
      if (res.ok) {
        setData(() => devotess)
      }
    } catch (error) {
      console.error('Failed to fetch booking trends:', error);
    }
  }

  useEffect(() => {
    fetchData()
  }, [])
  return (
    <>
      {data && data.length !== 0 ?
        <div className='h-full w-full flex justify-center items-center'>
          <div className="wrapper h-39/40 w-19/20">
            <div className="h-1/10 flex flex-col gap-1 justify-center border px-5 bg-amber-800">
              <h1 className='text-amber-300 text-xl'>Devotess</h1>
              <p className='text-blue-300 text-sm'>All Registered Devotees</p>
            </div>
            <div className=" h-3/5 w-full flex justify-center items-center">
              <div className="h-38/40 w-full border overflow-auto bg-gray-700">
                <table className="w-full text-left whitespace-nowrap text-[11px]">
                  <thead className="bg-gray-50 text-gray-700 ">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Name</th>
                      <th className="px-3 py-2 font-semibold">Email</th>
                      <th className="px-3 py-2 font-semibold">Phone No.</th>
                      <th className="px-3 py-2 font-semibold">Total Bookings</th>
                    </tr>
                  </thead>

                  <tbody>
                    {(data && data.length !== 0) && data.map((devotee: any, index: number) => (
                      <tr
                        key={index}
                        className="border-b border-gray-100 hover:bg-gray-900 transition-colors"
                      >
                        <td className="px-3 py-2 font-medium text-orange-600">
                          {devotee.name}
                        </td>

                        <td className="px-3 py-2 text-gray-100">
                          {devotee.email}
                        </td>

                        <td className="px-3 py-2 text-gray-300">
                          {devotee.phone}
                        </td>

                        <td className="px-3 py-2 text-green-100">
                          {devotee.totalBookings}
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="h-3/10 w-full flex justify-center items-center">
              <button className='px-4 py-1 border bg-amber-300 rounded-2xl text-red-600 border-gray-600 cursor-pointer' onClick={() => window.open('http://localhost:3000/csv/allDevotees', '_blank')}>
                Export CSV
              </button>
            </div>
          </div>
        </div>
        : <Loader text='Devotees data' textStyle='text-red-300' loaderStyle={{ color: 'border-t-red-500' }} />}
    </>
  )
}

export default devotee