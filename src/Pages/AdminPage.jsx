import "./AdminPage.css"

const AdminPage = () => {
  return (
    <div>
        <h1 className="admin-page-heading">Admin Dashboard</h1>
        <p className="admin-page-paragraph">Welcome to the admin dashboard! Here you can manage your hotel bookings, view analytics, and perform administrative tasks.</p>
        <ul className="hotels-list-ul">
          <li>
            <img className="hotels-list-img" src="https://images.pexels.com/photos/2034335/pexels-photo-2034335.jpeg?cs=srgb&dl=architecture-building-chairs-2034335.jpg&fm=jpg" alt="the Arca" />
            <div className="admin-hotels-list-details">
            <h2>Hotel Name : the Arca</h2>
            <p>Price: $2000</p>
            <p>Pin Code: 34536</p>
            <p>City: Vizag</p>
            </div>
          </li>
           <li>
            <img className="hotels-list-img" src="https://wallpapercave.com/wp/wp1846099.jpg" alt="Azora" />
            <div className="admin-hotels-list-details">
            <h2>Hotel Name : Azora</h2>
            <p>Price: $3500</p>
            <p>Pin Code: 435627</p>
            <p>City: goa</p>
            </div>
          </li>
           <li>
            <img className="hotels-list-img" src="https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?cs=srgb&dl=pexels-thorsten-technoman-109353-338504.jpg&fm=jpg" alt="Resort Terra" />
            <div className="admin-hotels-list-details">
            <h2>Hotel Name : Resort Terra</h2>
            <p>Price: $4000</p>
            <p>Pin Code: 45673</p>
            <p>City: banglore</p>
            </div>
          </li>
        </ul>
    </div>
  )
}

export default AdminPage