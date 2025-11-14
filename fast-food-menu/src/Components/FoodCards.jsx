import React from "react";

const FoodCards = ({
  imgn,
  foodName,
  description,
  price,
  buttonSubmit,
  cardStyle,
  onAddToOrder,
}) => {
  return (
    <div className="food-card  p-5" style={cardStyle}>
      <img src={imgn} alt={foodName} className="card-img" />
      <h5 className="card-title pt-md-4">{foodName}</h5>
      <p className="card-description pt-md-4">{description}</p>
      <p className="card-price">{price}</p>
      <button
        className="card-button mt-md-4"
        type="button"
        aria-label="add to order"
        onClick={onAddToOrder}
      >
        {buttonSubmit}
      </button>
    </div>
  );
};
export default FoodCards;
