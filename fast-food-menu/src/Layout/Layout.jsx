import { useState } from "react";
import Header from "../Components/Header";

const Layout = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className={`app ${theme}-theme`}>
      <Header buttonChange={toggleTheme} />
      <menu>{children}</menu>
      <footer className="ps-4 pb-2">© 2025</footer>
    </div>
  );
};
export default Layout;
