import React from "react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  return (
    <>
      <section className="hero">
        <h2>Find Your Perfect Stay</h2>
        <p>Clean spaces. Comfortable living. Memorable experiences.</p>
        <button onClick={() => navigate("/allstays")}>
          Explore More Stays
        </button>
      </section>
    </>
  );
}

export default Hero;
