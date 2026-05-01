import React,{useState} from 'react'
import { useDispatch,useSelector } from 'react-redux';
import { addHotelToDatabase } from '../ReduxStore/HotelsListingSlice';
import { updateHotelInDatabase } from '../ReduxStore/HotelsListingSlice';
import HotelsList from '../Components/HotelsList';
import { hotelsListActions } from '../ReduxStore/HotelsListingSlice';
import "./HotelsListingPage.css"

const HotelsListingPage = () => {

 const dispatch = useDispatch();
 const hotelsArray = useSelector((state) => state.hotelsList.hotelsArray);
 const [hotelName, setHotelName] = useState("");
 const [price, setPrice] = useState("");
 const [pincode, setPincode] = useState("");
 const [city, setCity] = useState("");
 const [imageUrl, setImageUrl] = useState("");
 const [editId, setEditId] = useState(null);

 const editHotelHandler = (hotel) => {
    setHotelName(hotel.hotelName);
    setPrice(hotel.price);
    setPincode(hotel.pincode);
    setCity(hotel.city);
    setImageUrl(hotel.imageUrl);
    setEditId(hotel.id);
 };


 const addHotelHandler = (e) => {
    e.preventDefault();
    if (!hotelName || !price || !pincode || !city || !imageUrl) {
        alert("Please fill in all fields.");
        return;
    }
    const hotelData = {
        hotelName,
        price: +price,
        pincode: pincode,
        city,
        imageUrl
    };
     
     if(editId){
        dispatch(hotelsListActions.updateHotel({ ...hotelData, id: editId }));
        dispatch(updateHotelInDatabase(editId, hotelData));
        setEditId(null);
     }
      else{
    dispatch(addHotelToDatabase(hotelData));
     }
     
    setHotelName("");
    setPrice("");
    setPincode("");
    setCity("");
    setImageUrl("");
 };


  return (
    <div>
        <h1 className='hotels-list-heading'>Add Hotel</h1>
        <div>
        <form className="hotels-list-form" onSubmit={addHotelHandler}>
        <label htmlFor="hotel-name">Hotel Name</label>
        <input type="text" id="hotel-name" value={hotelName} onChange={(e) => setHotelName(e.target.value)} placeholder="Enter hotel name" />
        <label htmlFor="price">Price Per Night</label>
        <input type="number" id="price" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Enter price" />
        <label htmlFor="pincode">Pin Code</label>
        <input type="number" id="pincode" value={pincode} onChange={(e) => setPincode(e.target.value)} placeholder="Enter pin code" />
        <label htmlFor="city">City</label>
        <input type="text" id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Enter city" />
        <label htmlFor="imageurl">Image URL</label>
        <input type="url" id="imageurl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="Paste image Link" />
        <button type="submit">{editId ? "Update Hotel" : "Add Hotel"}</button>
        </form>
        </div>
        <div>
            <ul className='hotels-list-ul'>
                {hotelsArray.map((hotel) => (
                    <HotelsList key = {hotel.id}
                                id = {hotel.id}
                                hotelName = {hotel.hotelName}
                                price = {hotel.price}
                                pincode = {hotel.pincode}
                                city = {hotel.city}
                                imageUrl = {hotel.imageUrl}
                                onEdit = {editHotelHandler} />
                                 
                )) 
                }
            </ul>
        </div>
    </div>
  )
}

export default HotelsListingPage;