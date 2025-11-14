import FoodCards from "../Components/FoodCards";
import foods from "../data/foods";

const MenuPage = () => {
  return (
    <div className="container bg-light my-4 p-4">
      <div className="row g-5">
        {foods.map((food) => (
          <div key={food.id} className="col-12 col-md-4 col-sm-6">
            <FoodCards
              imgn={food.imagen}
              foodName={food.foodName}
              description={food.description}
              price={food.price}
              buttonSubmit="Add to order"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuPage;
