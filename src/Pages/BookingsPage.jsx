import React from "react"
import {useSelector,useDispatch} from "react-redux"
import BookingsList from "../Components/BookingsList"
import "./BookingsPage.css"

const BookingsPage = () => {

  const bookingsData = useSelector((state) => state.bookings.bookingsArray)
  const filteredBookingsData = bookingsData.filter((booking) => booking.status !== "rejected")

  return (
    <div>
        <h1 className="bookings-list-heading">Bookings List</h1>
        {filteredBookingsData.length === 0 ? (
            <p className='no-bookings'>You have no bookings...</p>
        ) : (
        <ul className="bookings-list-ul">
          {filteredBookingsData.map((booking) => 
                   (
                    <BookingsList key = {booking.id}
                                  id = {booking.id}
                                  hotelName={booking.hotelName}
                                  price={booking.price}
                                  pincode={booking.pincode}
                                  city={booking.city}
                                  imageUrl={booking.imageUrl}
                                  user={booking.user}
                                  guests={booking.guests}
                                  checkinDate={booking.checkinDate}
                                  checkoutDate={booking.checkoutDate}
                                  status={booking.status}
                    /> )
          )}
        </ul>
  )
}
      </div>
  )
}

export default BookingsPage