import React from "react";
import { deleteHotelFromDatabase } from "../ReduxStore/HotelsListingSlice";
import { useDispatch } from "react-redux";
import { hotelsListActions } from "../ReduxStore/HotelsListingSlice";
import "./HotelsList.css"

const HotelsList = (props) => {

    const dispatch = useDispatch();

    const editHandler = () => {
        props.onEdit(props);
     };

     const deleteHandler = () => {
         dispatch(hotelsListActions.deleteHotelFromArray(props.id));
         dispatch(deleteHotelFromDatabase(props.id));
     };

    return (
        <li>
            <img className="hotels-list-img" src={props.imageUrl} alt={props.hotelName} />
            <div className="hotels-list-details">
            <h2>{props.hotelName}</h2>
            <p>Price: ${props.price}</p>
            <p>Pin Code: {props.pincode}</p>
            <p>City: {props.city}</p>
            </div>
            <div className="admin-btn">
            <button onClick={editHandler}>Edit</button>
            <button onClick={deleteHandler}>Delete</button>
            </div>
        </li>
    );
};

export default HotelsList;