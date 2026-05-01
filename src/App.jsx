import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Route, Switch,Redirect } from 'react-router-dom';
import { authActions } from './ReduxStore/AuthSlice';
import AdminPage from './Pages/AdminPage';
import BookingsPage from './Pages/BookingsPage';
import HotelsListingPage from './Pages/HotelsListingPage';
import LoginSignUpPage from './Pages/LoginSignUpPage';
import Navbar from './Components/Navbar';
import { fetchHotelsFromDatabase } from './ReduxStore/HotelsListingSlice';
import { fetchBookingsFromDatabase } from './ReduxStore/BookingsSlice';
import "./App.css"

function App() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

    useEffect(() => {
          if (auth.isUserLoggedIn) {
            dispatch(fetchHotelsFromDatabase());
          }
        }, [auth, dispatch]);

    useEffect(() => {
      if (auth.isUserLoggedIn) {
        dispatch(fetchBookingsFromDatabase());
      }
    }, [auth, dispatch]);


   useEffect(() => {
            const interval = setInterval(() => {
              if (auth.isUserLoggedIn) {
                dispatch(fetchBookingsFromDatabase());
              }
            }, 3000);
            return () => clearInterval(interval);
        },[auth]);

  useEffect(() => {
    if(!auth.token){
      return;
    }
    const verifyToken = async () => {
      try {
        const response = await fetch(
      "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=AIzaSyDWQrdbUSE0IIOy68rPcOXwN6jRbHCG9R0",
      {
        method: "POST",
        body: JSON.stringify({
          idToken: auth.token,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      }
      );
          if (!response.ok) {
            dispatch(authActions.removeCredentials());
          }
        } catch (error) {
          dispatch(authActions.removeCredentials());
        }
      };

      verifyToken();
       },[auth]);

  return (
    <>
      {auth.isUserLoggedIn && <Navbar />}
      <main>
      <Switch>
        <Route path="/auth" exact>
          {!auth.isUserLoggedIn ? <LoginSignUpPage /> : <Redirect to="/admin" />}
        </Route>
        <Route path="/admin" exact>
          {auth.isUserLoggedIn ? <AdminPage /> : <Redirect to="/auth" />}
        </Route>
        <Route path="/bookings" exact>
          {auth.isUserLoggedIn ? <BookingsPage /> : <Redirect to="/auth" />}
        </Route>
        <Route path="/hotels-listing" exact>
          {auth.isUserLoggedIn ? <HotelsListingPage /> : <Redirect to="/auth" />}
        </Route>
          <Route path="*">
          {auth.isUserLoggedIn ? <Redirect to="/admin" /> : <Redirect to="/auth" />}
        </Route>
      </Switch>
      </main>
    </>
  )
}

export default App
