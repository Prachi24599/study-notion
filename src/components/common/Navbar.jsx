import React from "react";
import { Link, matchPath } from "react-router-dom";
import logo from "../../assets/Logo.svg";
import { toast } from "react-hot-toast";
import { NavbarLinks } from "../../data/navbar-links"
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { AiOutlineShoppingCart } from "react-icons/ai";
import ProfileDropDown from "../core/Auth/ProfileDropDown";

const Navbar = () => {

  const {token} = useSelector((state) => state.auth);
  const {user} = useSelector((state) => state.profile);
  const {totalItems} = useSelector((state) => state.cart);

  const location = useLocation();

  const matchRoute = (route) => {
    return matchPath({path:route}, location.pathname);
  }

  return (
    <div className="flex justify-between items-center w-11/12 max-w-[1160px] py-4 mx-auto">
      {/* logo */}
      <Link to="/">
        <img src={logo} alt="logo" width={160} height={32} loading="lazy" />
      </Link>
      {/* links */}
      <nav>
        <ul className="flex gap-x-6 text-richblack-25">
          {
            NavbarLinks.map((link, index) => (
              <li key={index}>
                  {
                    link.title === "Catalog" 
                      ? (<div></div>)  
                      : <Link to={link?.path}>
                          <p className={`${matchRoute(link?.path) ? "text-yellow-25" : "text-richblack-25"}`}>
                            {link.title}
                          </p>
                        </Link>
                  }
              </li>
            ))
          }
        </ul>
      </nav>
      {/* Login Signup Logout Dashboard */}
      <div className="flex gap-x-4 items-center">
          {
            user && user?.accountType !== "Instructor" && (
              <Link to="/dashboard/cart" className="relative">
                  <AiOutlineShoppingCart />
                  {
                    totalItems > 0 && (
                      <span>
                          {totalItems}
                      </span>
                    )
                  }
              </Link>
            )
          }
          {
            token === null && (
              <Link to="/login">
                <button className="border border-richblack-700 bg-richblack-800 px-[12px] py-[8px] text-richblack-100 rounded-md">
                  Log in
                </button>
              </Link>
            )
          }
          {
            token === null && (
              <Link to="/signup">
                <button className="border border-richblack-700 bg-richblack-800 px-[12px] py-[8px] text-richblack-100 rounded-md">
                  Sign up
                </button>
              </Link>
            )
          }
          {
            token !== null && <ProfileDropDown/>
          }
      </div>
    </div>
  );
};

export default Navbar;
