import FoodCards from "../Components/FoodCards";
import foods from "../data/foods";
import OrderList from "../Components/OrderList";
import { useState } from "react";

const MenuPage = () => {
  const [order, setOrder] = useState([]);

  const handleAddToOrder = (food) => {
    setOrder((prev) => {
      const exciting = prev.find((item) => item.id === food.id);

      if (exciting) {
        return prev.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [
        ...prev,
        {
          id: food.id,
          foodName: food.foodName,
          price: food.price,
          quantity: 1,
        },
      ];
    });
  };

  //increase quantity in order

  const handleIncrease = (id) => {
    setOrder((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  //decrease quantity / remove if 0

  const handleDecrease = (id) => {
    setOrder((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <>
      <div className="container content-block my-4 p-4">
        <div className="row g-5">
          {foods.map((food) => (
            <div key={food.id} className="col-12 col-md-4 col-sm-6">
              <FoodCards
                imgn={food.imagen}
                foodName={food.foodName}
                description={food.description}
                price={food.price}
                buttonSubmit="Add to order"
                onAddToOrder={() => handleAddToOrder(food)}
              />
            </div>
          ))}
        </div>
      </div>
      <OrderList
        items={order}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
      />
    </>
  );
};

export default MenuPage;
