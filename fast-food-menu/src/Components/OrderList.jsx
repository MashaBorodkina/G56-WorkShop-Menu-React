import { BsPatchPlus } from "react-icons/bs";
import { BsPatchMinus } from "react-icons/bs";

const OrderList = ({ items, onIncrease, onDecrease }) => {
  const total = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  return (
    <div className="container d-flex justify-content-between align-items-center">
      <h2 className="p-2 ps-4">Your Order</h2>
      <div className="container d-flex justify-content-between align-items-center">
        <p>Order Details</p>
        <>
          <ul className="list-group">
            {items.map((item) => (
              <li
                key={item.id}
                lassName="list-group-item d-flex justify-content-between align-items-center"
              >
                <span className="me-2">{item.foodName}</span>
                <div className="d-flex align-items-center">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    aria-label="decrease"
                    onClick={() => onDecrease(item.id)}
                  >
                    <BsPatchMinus size={20} />
                  </button>
                  <span className="mx-2">{item.quantity}</span>
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    aria-label="increase"
                    onClick={() => onIncrease(item.id)}
                  >
                    <BsPatchPlus size={20} />
                  </button>
                  <span className="mx-2">
                    SEK {(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-3 text-end fw-bold">
            Total: SEK {total.toFixed(2)}
          </div>
        </>
      </div>
    </div>
  );
};
export default OrderList;
