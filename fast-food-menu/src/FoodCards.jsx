import React from "react";

const FoodCards = ({
  imgn,
  foodName,
  description,
  price,
  buttonSubmit,
  cardStyle,
}) => {
  return (
    <div className="food-card" style={cardStyle}>
      <img src={imgn} alt={foodName} className="card-img" />
      <h5 className="card-title">{foodName}</h5>
      <p className="card-description">{description}</p>
      <p className="card-price">{price}</p>
      <button className="card-button">{buttonSubmit}</button>
    </div>
  );
};
export default FoodCards;
