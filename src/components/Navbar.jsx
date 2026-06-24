
import { Link } from "react-router-dom";

function Navbar(){
  return(
    <nav>

      <div className="logo">
        Eventify
      </div>

      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/create">Create Event</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/login">Login</Link>
      </div>

    </nav>
  )
}

export default Navbar;
