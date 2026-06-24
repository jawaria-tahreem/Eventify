import { useState } from "react";
import axios from "axios";

function CreateEvent(){

  const [title,setTitle] = useState("");
  const [category,setCategory] = useState("");

  const handleSubmit = async(e)=>{
    e.preventDefault();

    await axios.post("http://localhost:5000/addEvent",{
      title,
      category
    });

    alert("Event Saved In MongoDB");

    setTitle("");
    setCategory("");
  }

  return(
    <div className="login-container">

      <form className="form-box" onSubmit={handleSubmit}>

        <h2>Create Event</h2>

        <input
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />

        <select
          value={category}
          onChange={(e)=>setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option>Music</option>
          <option>Technology</option>
          <option>Sports</option>
        </select>

        <button type="submit">
          Create Event
        </button>

      </form>

    </div>
  )
}

export default CreateEvent;