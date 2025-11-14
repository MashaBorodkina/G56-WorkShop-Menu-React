import { BsCircleHalf } from "react-icons/bs";

const ChangeButton = ({ onClick }) => {
  return (
    <button
      className="btn theme-toggle-btn ps-2 pb-2"
      type="button"
      aria-label="change theme"
      onClick={onClick}
    >
      <BsCircleHalf size={20} />
    </button>
  );
};

const Header = ({ buttonChange }) => {
  return (
    <div className="container d-flex justify-content-between align-items-center">
      <h2 className="p-2 ps-4">Fast Food Menu</h2>
      <ChangeButton onClick={buttonChange} />
    </div>
  );
};
export default Header;
