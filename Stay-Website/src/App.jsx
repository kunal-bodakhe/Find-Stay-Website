import { useState } from "react";
import "./App.css";
import Home from "./Pages/Home";
import StayDetails from "./Pages/StayDetails";
import { Routes, Route } from "react-router-dom";
import AllStays from "./Pages/AllStays";
import Contact from "./Pages/Contact";

function App() {
  return (
    <>
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/stay/:id" element={<StayDetails />} />
      <Route path="/allstays" element={<AllStays />} />
      <Route path="/allstays/stay/:id" element={<StayDetails />} />
      <Route path="/Contact" element={<Contact />} />
    </Routes>
    </>
  )
}

export default App;
