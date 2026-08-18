 import 'bootstrap/dist/css/bootstrap.min.css'
 import 'bootstrap/dist/js/bootstrap.bundle.min.js'
// import { useState } from 'react'
// import reactLogo from './assets/react.svg'

import { Form, Route, Routes } from "react-router-dom";
import Home from './components/navbar/Home'
import LinkPage from './components/navbar/LinkPage'
import Dropdown from './components/navbar/Dropdown'
import FormHandle from './form/Form';
import ToDoList from './components/todo/ToDoList';
import NewForm from './components/NewForm'

// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
// import Card from './components/Card'
// import Navbar from './components/navbar/Navbar'
// import Home from './components/navbar/Home'




// function App() {

//   return (
    
//     <>
//     <Navbar/>
// <Card/>
// <Home />
//      </>
     
   
//   )
// }


// export default App

// import "bootstrap/dist/css/bootstrap.min.css";
// import "./App.css";

// import { BrowserRouter, Routes, Route } from "react-router-dom";


function App() {
  return (
  //   <BrowserRouter>
  //     <Navbar />

  //     <Routes>

  //       {/* Main page */}
  //       <Route
  //         path="/"
  //         element={<h1>Welcome to Main Page</h1>}
  //       />

  //       {/* Home page */}
  //       <Route
  //         path="/home"
  //         element={<Home />}
  //       />

  //       {/* Card page */}
  //       <Route
  //         path="/card"
  //         element={<Card />}
  //       />

  //       {/* Link page */}
  //       <Route
  //         path="/link"
  //         element={<h1>Click Link</h1>}
  //       />
  // <Route 
  //   path="/Dropdown" 
  //   element={<Dropdown />} />


  //     </Routes>
  //   </BrowserRouter> 


<>
<FormHandle/>
<ToDoList/>
<NewForm  />
<Routes>


<Route path="/" 
element={<Home/>}  />


<Route path="/Link"
element={<LinkPage/>}  />

<Route path="/Dropdown"
element={<Dropdown/>}  />




</Routes>




</>

  );
}

export default App;