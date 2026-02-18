// import { useState } from "react";
import { useState, useEffect } from "react";
import StayCard from "../components/StayCard";
import Header from "../components/Header";
import Footer from "../components/Footer";

function AllStays(params) {
  const [stays, setstays] = useState([]);
  const [staysimgurl, setstaysimgurl] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=50")
      .then((res) => res.json())
      .then((response) => {
        setstays(response);
        console.log("DATA stays ?:", response);
      });
  }, []);
  useEffect(() => {
    fetch("https://picsum.photos/v2/list?page=1&limit=50")
      .then((res) => res.json())
      .then((data) => {
        setstaysimgurl(data);
        console.log("DATA IMG ?:", data);
      });
  }, []);
  //   localStorage.setItem()
  // if (!staysimgurl) return <h2>Loading...</h2>;
  return (
    <>
      <Header />
      <section className="allstay-grid-section">
        {/* <button>Back to home page</button> */}
        <h2>Featured Stays</h2>
        <div className="grid">
          {stays.map((stay, index) => (
            <StayCard key={stay.id} stay={stay} image={staysimgurl[index]} />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}

export default AllStays;
