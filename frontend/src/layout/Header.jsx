import React from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/LOGO.webp";

function Header() {
  return (
    <>
      <nav className="flex justify-between">
        <div className="flex gap-2">
          <div className="LOGO">
            <img src={Logo} alt="Logo" className="w-20 h-15" />
          </div>
          <div className="mt-4">
            <ul className="flex gap-2">
              <li>
                <Link to="/">Dashboard</Link>
              </li>
              <li>
                <Link to="/product">Product</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;
