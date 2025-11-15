import { BsPatchPlus } from "react-icons/bs";
import { BsPatchMinus } from "react-icons/bs";

const OrderList = ({ items, onIncrease, onDecrease }) => {
  const total = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  return (
    <div className="container my-4 p-0">
      <h2 className="p-2 ps-4">Your Order</h2>
      <div className="container content-block p-5 my-1 order-dark-theme">
        <div className="order-inner">
          <p className="order-subtitle mb-3 fw-semibold">Order Details</p>

          <ul className="order-list">
            {items.map((item) => (
              <li key={item.id} className="order-row">
                <span className="order-item-name">{item.foodName}</span>
                <div className="order-qty">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    aria-label="decrease"
                    onClick={() => onDecrease(item.id)}
                  >
                    <BsPatchMinus size={20} />
                  </button>
                  <span className="order-qty-value mx-2">{item.quantity}</span>
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    aria-label="increase"
                    onClick={() => onIncrease(item.id)}
                  >
                    <BsPatchPlus size={20} />
                  </button>
                </div>
                <span className="order-item-price">
                  SEK {(item.price * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
          <div className="order-total mt-3 text-end fw-bold">
            Total: SEK {total.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
};
export default OrderList;
