import React from "react";
import {useDispatch} from "react-redux"
import { updateBookingToDatabase } from "../ReduxStore/BookingsSlice";
import { bookingsActions } from "../ReduxStore/BookingsSlice";
import "./BookingsList.css"

const BookingsList = (props) => {

    const dispatch = useDispatch();

    const confirmHandler = () => {

        const updatedBookingData = {
            hotelName: props.hotelName,
            price: props.price,
            pincode: props.pincode,
            city: props.city,
            imageUrl: props.imageUrl,
            user: props.user,
            guests: props.guests,
            checkinDate: props.checkinDate,
            checkoutDate: props.checkoutDate,
            status: "confirmed"
        }
       
        dispatch(bookingsActions.updateBookingsArray({
                      id : props.id,
             bookingData : updatedBookingData
        }));

        dispatch(updateBookingToDatabase(updatedBookingData,props.id));
    }

    const rejectHandler = () => {

         const updatedBookingData = {
            hotelName: props.hotelName,
            price: props.price,
            pincode: props.pincode,
            city: props.city,
            imageUrl: props.imageUrl,
            user: props.user,
            guests: props.guests,
            checkinDate: props.checkinDate,
            checkoutDate: props.checkoutDate,
            status: "rejected"
        }
       
        dispatch(bookingsActions.updateBookingsArray({
                      id : props.id,
             bookingData : updatedBookingData
        }));

        dispatch(updateBookingToDatabase(updatedBookingData,props.id));
    }

    return(
            <li className="booking-list-li">
                <img className="booking-hotel-img" src={props.imageUrl} alt={props.hotelName} />
                <div className="booking-hotel-details">
                <h2>{props.hotelName}</h2>
                <p>Price: ${props.price}</p>
                <p>Pin Code: {props.pincode}</p>
                <p>City: {props.city}</p>
                </div>
                <div className="user-booking-details">
                <p>User: {props.user}</p>
                <p>Guests: {props.guests}</p>
                <p>Check-in: {props.checkinDate}</p>
                <p>Check-out: {props.checkoutDate}</p>
                </div>
                <div className="admin-btn">
                {props.status === "pending" && <button onClick={rejectHandler}>reject</button>}
                {props.status === "pending" && <button onClick={confirmHandler}>confirm</button>}
                </div>
            </li>
    )
}

export default BookingsList;