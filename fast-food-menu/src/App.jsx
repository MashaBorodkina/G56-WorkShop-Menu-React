import "./index.css";
import "./App.css";
import FoodCards from "./FoodCards.jsx";

function App() {
  return (
    <div>
      <FoodCards
        imgn="/images/burger.png" // картинка (просто пример)
        foodName="Cheeseburger"
        description="Очень вкусный чизбургер с сыром"
        price="$5.99"
        buttonSubmit="Add to order"
        cardStyle={{ width: "250px" }} // просто чтобы проверить, что style работает
      />
    </div>
  );
}

export default App;
