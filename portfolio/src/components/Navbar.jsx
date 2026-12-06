import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      <div className="logo">
        Arwen<span>.</span>
      </div>

      <nav>

        <a href="#">Home</a>

        <a href="#">Services</a>

        <a href="#">Portfolio</a>

        <a href="#">About</a>

        <a href="#">Contact</a>

      </nav>

      <button>Start Project</button>

    </header>
  );
}

export default Navbar;