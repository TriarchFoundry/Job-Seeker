import { Link } from 'react-router-dom';
import logo from "../assets/LogoOfJobSeeker.png"; // replace with your logo
import heroImage from "../assets/hero.png"; // your hero image
function Navbar() {
  return (
    <header className="header">
            <div className="container">
              <nav className="navbar">
                <div className="logo">
                  <img src={logo} width="120" height="120" alt="Logo" />
                </div>
    
                <ul className="nav-menu">
                  <li className="nav-item">
                    <Link to="/" className="nav-link active">
                      Home
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/companyreview">Company Review</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/jobs">Jobs</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/employees">Employees</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/about">About</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/login" className="btn-login">
                      Login
                    </Link>
                  </li>
                </ul>
    
                <div className="hamburger">
                  <span className="bar"></span>
                  <span className="bar"></span>
                  <span className="bar"></span>
                </div>
              </nav>
            </div>
          </header>
  );
}

export default Navbar;