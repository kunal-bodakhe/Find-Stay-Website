import { useState } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import StayGrid from "../components/StayGrid";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Header/>
      <Hero/>
      <StayGrid/>
      <Footer/>
    </>
  )
}
export default Home;