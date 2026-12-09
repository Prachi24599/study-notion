import React from "react";
import { Link, matchPath } from "react-router-dom";
import logo from "../../assets/Logo.svg";
import { toast } from "react-hot-toast";
import { NavbarLinks } from "../../data/navbar-links"
import { useLocation } from "react-router-dom";

const Navbar = (props) => {
  const location = useLocation();
  let isLoggedIn = props.isLoggedIn;
  let setIsLoggedIn = props.setIsLoggedIn;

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
      <div className="flex items-center gap-x-4">
        {/* Login button will be visible only when user is not logged in */}

        {!isLoggedIn && (
          <Link to="/login">
            <button className="bg-richblack-800 text-richblack-100 py-[8px] px-[12px] rounded-[8px] border border-richblack-700">
              Log in
            </button>
          </Link>
        )}
        {!isLoggedIn && (
          <Link to="/signup">
            <button className="bg-richblack-800 text-richblack-100 py-[8px] px-[12px] rounded-[8px] border border-richblack-700">
              Sign up
            </button>
          </Link>
        )}
        {isLoggedIn && (
          <Link to="/">
            <button
              className="bg-richblack-800 text-richblack-100 py-[8px] px-[12px] rounded-[8px] border border-richblack-700"
              onClick={() => {
                setIsLoggedIn(false);
                toast.success("Logged Out");
              }}
            >
              Log Out
            </button>
          </Link>
        )}
        {isLoggedIn && (
          <Link to="/dashboard">
            <button className="bg-richblack-800 text-richblack-100 py-[8px] px-[12px] rounded-[8px] border border-richblack-700">
              Dashboard
            </button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
