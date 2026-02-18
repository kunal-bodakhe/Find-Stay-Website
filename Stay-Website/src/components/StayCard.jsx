import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

function StayCard({ stay, image }) {
  const navigate = useNavigate();
  const location= useLocation();
  function ViewStay() {
    if (location.pathname.startsWith(`/allstays`)) {
      navigate(`/allstays/stay/${stay.id}`);
    } else {
      navigate(`/stay/${stay.id}`);
    }
  }
  return (
    <>
      <div className="card">
        {image && (
          <img
            src={`https://picsum.photos/id/${image.id}/400/300`}
            alt={stay.title}
          />
        )}

        <div className="card-content">
          <h3>{stay.title}</h3>
          <button onClick={ViewStay}>View Stay</button>
        </div>
      </div>
    </>
  );
}

export default StayCard;
