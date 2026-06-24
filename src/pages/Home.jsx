
import { useEffect, useState } from "react";

function Home({ bookTicket }){

  const [events,setEvents] = useState([]);

  useEffect(()=>{

    setEvents([
      {
        id:1,
        title:"Music Concert",
        category:"Music",
        image:"https://images.unsplash.com/photo-1501386761578-eac5c94b800a"
      },
      {
        id:2,
        title:"Tech Conference",
        category:"Technology",
        image:"https://images.unsplash.com/photo-1511578314322-379afb476865"
      },
      {
        id:3,
        title:"Food Festival",
        category:"Food",
        image:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
      }
    ])

  },[])

  return(
    <>

      <section className="hero">

        <h1>Event Management Platform</h1>

        <p>
          Event Creation, Ticket Booking,
          QR Tickets and User Profiles
        </p>

      </section>

      <div className="cards">

        {events.map((event)=>(

          <div className="card" key={event.id}>

            <img src={event.image} alt={event.title} />

            <div className="card-content">

              <h2>{event.title}</h2>

              <p>{event.category}</p>

              <button
                onClick={()=>bookTicket(event)}
              >
                Book Ticket
              </button>

            </div>

          </div>

        ))}

      </div>

    </>
  )
}

export default Home;
