
function Profile({ myEvents, myTickets }){

  return(
    <div className="profile-page">

      <div className="profile-card">

        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="profile"
        />

        <h1>Jawaria Tahreem</h1>

        <p>jawaria@gmail.com</p>

      </div>

      <div className="events-section">

        <h2>My Created Events</h2>

        <div className="event-list">

          {myEvents.length === 0 ? (
            <p>No Events Created Yet</p>
          ) : (
            myEvents.map((event,index)=>(
              <div className="my-event-card" key={index}>

                <h3>{event.title}</h3>

                <p>{event.category}</p>

              </div>
            ))
          )}

        </div>

      </div>

      <div className="events-section">

        <h2>My Tickets</h2>

        <div className="event-list">

          {myTickets.length === 0 ? (
            <p>No Tickets Booked Yet</p>
          ) : (
            myTickets.map((ticket,index)=>(
              <div className="my-event-card" key={index}>

                <h3>{ticket.title}</h3>

                <p>{ticket.category}</p>

                <p>QR Ticket Generated</p>

              </div>
            ))
          )}

        </div>

      </div>

    </div>
  )
}

export default Profile;
