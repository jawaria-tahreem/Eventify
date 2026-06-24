
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import CreateEvent from "./pages/CreateEvent";
import Profile from "./pages/Profile";

function App(){

  const [myEvents,setMyEvents] = useState([]);
  const [myTickets,setMyTickets] = useState([]);

  const addEvent = (event)=>{
    setMyEvents([...myEvents,event]);
  }

  const bookTicket = (ticket)=>{
    setMyTickets([...myTickets,ticket]);
    alert("QR Ticket Generated Successfully");
  }

  return(
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <Home bookTicket={bookTicket} />
          }
        />

        <Route
          path="/create"
          element={
            <CreateEvent addEvent={addEvent} />
          }
        />

        <Route
          path="/profile"
          element={
            <Profile
              myEvents={myEvents}
              myTickets={myTickets}
            />
          }
        />

        <Route
          path="/login"
          element={<Login />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App;
