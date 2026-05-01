import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  hotelsArray: [],
};

const hotelsListingSlice = createSlice({
    name: "hotelsListing",
    initialState,
    reducers: {
        setHotelsArray: (state, action) => {
            state.hotelsArray = action.payload;
        },
        updateHotel: (state, action) => {
            const updatedHotel = action.payload;
            const index = state.hotelsArray.findIndex(hotel => hotel.id === updatedHotel.id);
            if (index !== -1) {
                state.hotelsArray[index] = updatedHotel;
            }
        },
        deleteHotelFromArray: (state, action) => {
            const hotelId = action.payload;
            state.hotelsArray = state.hotelsArray.filter(hotel => hotel.id !== hotelId);
        }
    }
});

export const addHotelToDatabase = (hotelData) => {
    return async (dispatch) => {
        try {
            const response = await fetch("https://hotel-bookings-b8f97-default-rtdb.firebaseio.com/hotels.json", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(hotelData)
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error.message);
            }
    
            dispatch(fetchHotelsFromDatabase());
        } catch (error) {
            console.error("Error adding hotel:", error.message);
        }
    };
};

export const fetchHotelsFromDatabase = () => {
    return async (dispatch) => {
        try {
            const response = await fetch("https://hotel-bookings-b8f97-default-rtdb.firebaseio.com/hotels.json");
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error.message);
            }
            
            let hotelsArray = [];
            for (const key in data) {
                hotelsArray.push({
                    id: key,
                    ...data[key]
                });
            }
            dispatch(hotelsListActions.setHotelsArray(hotelsArray));
        } catch (error) {
            console.error("Error fetching hotels:", error.message);
        }
    };
};

export const updateHotelInDatabase = (hotelId, updatedHotelData) => {
    return async (dispatch) => {
        try {
            const response = await fetch(`https://hotel-bookings-b8f97-default-rtdb.firebaseio.com/hotels/${hotelId}.json`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedHotelData)
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error.message);
            }

        } catch (error) {
            console.error("Error updating hotel:", error.message);
        }
    };
};

export const deleteHotelFromDatabase = (hotelId) => {
    return async (dispatch) => {
        try {
            const response = await fetch(`https://hotel-bookings-b8f97-default-rtdb.firebaseio.com/hotels/${hotelId}.json`, {
                method: "DELETE"
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error.message);
            }
            
        } catch (error) {
            console.error("Error deleting hotel:", error.message);
        }
    };
};


export const hotelsListActions = hotelsListingSlice.actions;
export default hotelsListingSlice.reducer;