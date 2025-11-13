const Layout = ({ children }) => {
  return (
    <div className="container">
      <header>Fast Food Menu</header>
      <menu>{children}</menu>
      <footer>© 2025</footer>
    </div>
  );
};
export default Layout;
