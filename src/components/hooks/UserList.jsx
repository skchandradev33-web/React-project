// rafce
import React, { useState } from 'react'

const UserList = () => {
  const[name,setname]= useState("");
  console.log("name", name);

// useState
// useState
  return (
<>
<label>Name</label>
<input type="text"
         placeholder="Enter your Name"
         onChange={(e)=>setName(e)}
        required 
/>
<input type="text"
         placeholder="Enter your Mail"
         onChange={(e)=>setName(e)}
        required 
/>

</>
  )
}

export default UserList
