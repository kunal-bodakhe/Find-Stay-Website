import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";

function StayDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  const [stay, setStay] = useState(null);
  const [image, setImage] = useState(null);

  // fetch stay data
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => res.json())
      .then((data) => setStay(data));
  }, [id]);

  // fetch image
  useEffect(() => {
    setImage(`https://picsum.photos/id/${id - 1}/1000/600`);
  }, [id]);

  // loading state
  if (!stay) return <h2>Loading...</h2>;
  function Backbutton() {
    if (location.pathname.startsWith("/stay/")) {
      navigate("/");
    } else {
      navigate("/allstays");
    }
  }

  return (
    <>
      <div className="details-page">
        <img src={image} alt={stay.title} />

        <h1>{stay.title}</h1>

        <p>{stay.body}</p>
        <button className="Backbutton" onClick={Backbutton}>
          Go back
        </button>
      </div>
    </>
  );
}

export default StayDetails;
