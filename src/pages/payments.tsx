import { useEffect, useState } from "react";
import { FetchData } from "../utils/fetchData";
import Loader from '../components/loader'

const reports = () => {
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState('')
  const [copy, setCopy] = useState([])

  const getPayments = async () => {
    try {
      const res = await FetchData('bookings/payments', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!res.ok) {
        throw new Error('Failed to fetch payments');
      }

      const result = await res.json();
      setPayments(result.data)
      setCopy(result.data)
    } catch (error) {
      console.error('Error fetching payments:', error);
      return [];
    }
  };

  const exportCSV = async () => {
    const res = await FetchData('csv/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payments)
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

  const searchBy = (item: string) => {
    const d = copy.filter((payment: any) =>
      payment._id.toLowerCase().includes(item.toLowerCase()) ||
      payment.bookingDate.toLowerCase().includes(item.toLowerCase()) ||
      payment.payment.status.toLowerCase().includes(item.toLowerCase()) ||
      payment.payment.method.toLowerCase().includes(item.toLowerCase()) ||
      payment.payment.currency.toLowerCase().includes(item.toLowerCase()) ||
      payment.amount.toString().includes(item));
    setPayments(() => {
      if (d.length === 0) return copy
      return d
    })
  }

  useEffect(() => {
    getPayments()
  }, []);
  return (
    <>
      {payments && payments.length !== 0 ?
        <div className='h-full w-full flex justify-center items-center'>
          <div className="wrapper h-39/40 w-19/20">
            <div className=" h-1/10 w-full flex text-xs sm:text-sm border px-2 rounded-xl bg-amber-600">
              <div className="left  w-2/5 flex flex-col justify-center">
                <h1 className=' font-bold'>Payments</h1>
                <p>Track all payment transactions</p>
              </div>
              <div className="right w-3/5 flex flex-col sm:flex-row gap-2 justify-center items-center">
                <input onKeyDown={(e) => { if (e.key === 'Enter') searchBy(search) }} value={search} onChange={(e) => setSearch(e.target.value)} className='border mx-2 w-4/5 sm:w-3/5 placeholder:text-center' type="text" placeholder="search by anything" />

                <button className='border w-fit px-2 bg-amber-200 cursor-pointer' onClick={exportCSV}>Export CSV</button>
              </div>
            </div>
            <div className=" h-9/10 w-full flex justify-center items-center">
              <div className="h-38/40 w-full border overflow-auto bg-gray-700">
                <table className="w-full text-left whitespace-nowrap text-[9px] sm:text-sm">
                  <thead className="bg-gray-50 text-gray-700 ">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Transaction ID</th>
                      <th className="px-3 py-2 font-semibold">Booking ID</th>
                      <th className="px-3 py-2 font-semibold">Payment Method</th>
                      <th className="px-3 py-2 font-semibold">Status</th>
                      <th className="px-3 py-2 font-semibold">Currency</th>
                      <th className="px-3 py-2 font-semibold">Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {(payments && payments.length !== 0) && payments.map((payment: any) => (
                      <tr
                        key={payment._id}
                        className="border-b border-gray-100 hover:bg-gray-900 transition-colors"
                      >
                        <td className="px-3 py-2 font-medium text-orange-600">
                          {payment._id.slice(0, 6)}...
                        </td>

                        <td className="px-3 py-2 font-medium text-orange-600">
                          {payment.bookingId}
                        </td>

                        <td className="px-3 py-2 text-gray-100">
                          {payment.payment.method}
                        </td>

                        <td className="px-3 py-2 text-gray-300">
                          {payment.payment.status}
                        </td>

                        <td className="px-3 py-2 text-gray-300">
                          {payment.payment.currency}
                        </td>

                        <td className="px-3 py-2 text-green-100">
                          {payment.bookingDate.split("T")[0]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        : <Loader text='Payment details' textStyle='text-red-300' loaderStyle={{ color: 'border-t-red-500' }} />}
    </>
  )
}

export default reports