import CardsComp from '../components/home/cardsCom'
import BookingTrends from '../components/home/bookingTrends'
import PieCharts from '../components/home/pieChart'
import RecentBookings from '../components/home/recentBookings'

const dashboard = () => {

  return (
    <div className='h-full w-full flex justify-center items-center overflow-hidden'>
      <div className="wrapper w-19/20 h-39/40 ">
      <div className='h-1/20 w-full flex sm:flex-col sm:justify-center items-center'>
        <h1 className='text-amber-300'>Welcome Back, <span className='text-red-300'>Admin!</span></h1>
        <p className='hidden sm:block text-orange-400'>Manage Your temple puja bookings efficiently 🙏</p>
      </div>
      <div className="cards h-3/20 w-full">
        <CardsComp/>
      </div>
      <div className="bookingCharts h-3/5 w-full ">
        <div className="bookingTrends h-1/2 w-full flex justify-center items-center">
        <BookingTrends/>
        </div>
        <div className="bookingStatusDisttribution h-1/2 w-full flex justify-center items-center">
        <PieCharts/>
        </div>
      </div>
      <div className="bookingTable h-1/5 w-full flex justify-center items-center">
      <RecentBookings/>
      </div>
      </div>
    </div>
  )
}

export default dashboard