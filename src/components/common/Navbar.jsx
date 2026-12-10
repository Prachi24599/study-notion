import React, { useEffect, useState } from "react";
import { Link, matchPath } from "react-router-dom";
import logo from "../../assets/Logo.svg";
import { toast } from "react-hot-toast";
import { NavbarLinks } from "../../data/navbar-links"
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { AiOutlineShoppingCart } from "react-icons/ai";
import ProfileDropDown from "../core/Auth/ProfileDropDown";
import { apiConnector } from "../../services/apiconnector";
import { categories } from "../../services/apis"; 
import { MdKeyboardArrowDown } from "react-icons/md";

const Navbar = () => {

  const {token} = useSelector((state) => state.auth);
  const {user} = useSelector((state) => state.profile);
  const {totalItems} = useSelector((state) => state.cart);
  const location = useLocation();

  const [subLinks, setSubLinks] = useState([]);
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);

  const fetchSubLinks = async() => {
      try{
          const result = await apiConnector("GET", categories.CATEGORIES_API);
          console.log("Printing sublinks result", result.data.data);
          setSubLinks(result.data.data);
      }catch(error) {
          console.log("Could not fetch the category links!")
      }
  }

  useEffect(() => {
      fetchSubLinks();  
  }, [])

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
              <li key={index} className="cursor-pointer">
                  {
                    link.title === "Catalog" ? (
                      <div className="relative flex items-center gap-1">
                        <button
                          type="button"
                          aria-expanded={isCatalogOpen}
                          onClick={() => setIsCatalogOpen((open) => !open)}
                          className="flex items-center gap-1"
                        >
                          <span>{link.title}</span>
                          <MdKeyboardArrowDown />
                        </button>

                        {isCatalogOpen && (
                          <div className="absolute left-1/2 top-full z-50 mt-2 flex w-[300px] -translate-x-1/2 flex-col rounded-md bg-richblack-5 p-4 text-richblack-900">
                            <div className="absolute left-[60%] top-0 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded bg-richblack-5" />
                            {subLinks.length ? (
                              subLinks.map((subLink, index) => (
                                <Link
                                  to={`/catalog/${subLink?.name.split(" ").join("-").toLowerCase()}`}
                                  key={index}
                                  onClick={() => setIsCatalogOpen(false)}
                                  className="rounded-lg bg-transparent py-4 pl-4 hover:bg-richblack-50"
                                >
                                  <p>{subLink.name}</p>
                                </Link>
                              ))
                            ) : (
                              <p>No courses found</p>
                            )}
                          </div>
                        )}
                      </div>
                      ) : <Link to={link?.path}>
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
