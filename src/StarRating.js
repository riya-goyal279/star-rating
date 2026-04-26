import { useState } from "react";

const StarRating = ({ n }) => {
  const [rating, setRating] = useState(0);
  const [tempRating, setTempRating] = useState(0);

  return (
    <div className="star-container">
      {Array.from({ length: n }, (_, i) => (
        <div
          key={i}
          className={i < (tempRating || rating) ? "active" : ""}
          onClick={() => setRating(i + 1)}
          onMouseEnter={() => setTempRating(i + 1)}
          onMouseLeave={() => setTempRating(0)}
        >
          &#9733;
        </div>
      ))}
    </div>
  );
};

export default StarRating;
