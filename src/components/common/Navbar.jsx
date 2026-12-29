import React, { useEffect, useState } from "react";
import { Link, matchPath } from "react-router-dom";
import logo from "../../assets/Logo.svg";
import { NavbarLinks } from "../../data/navbar-links"
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { AiOutlineShoppingCart } from "react-icons/ai";
import ProfileDropDown from "../core/Auth/ProfileDropDown";
import { apiConnector } from "../../services/apiconnector";
import { categories } from "../../services/apis"; 
import { MdKeyboardArrowDown } from "react-icons/md";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {

  const {token} = useSelector((state) => state.auth);
  const {user} = useSelector((state) => state.profile);
  const {totalItems} = useSelector((state) => state.cart);
  const location = useLocation();

  const [subLinks, setSubLinks] = useState([]);
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCatalogOpen(false);
  }, [location.pathname])

  const matchRoute = (route) => {
    return matchPath({path:route}, location.pathname);
  }

  return (
    <header className="relative z-50 mx-auto w-11/12 max-w-[1160px] py-3">
      <div className="flex items-center justify-between gap-4">
      {/* logo */}
      <Link to="/">
        <img src={logo} alt="logo" width={160} height={32} loading="lazy" className="w-32 sm:w-40" />
      </Link>
      {/* links */}
      <nav className="hidden md:block">
        <ul className="flex gap-x-4 text-sm text-richblack-25 lg:gap-x-6 lg:text-base">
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
      <div className="hidden items-center gap-x-4 md:flex">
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
      <button
        type="button"
        aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMobileMenuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsMobileMenuOpen((open) => !open)}
        className="rounded-md border border-richblack-700 p-2 text-xl text-richblack-25 transition-colors hover:bg-richblack-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-50 md:hidden"
      >
        {isMobileMenuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
      </button>
      </div>

      {isMobileMenuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="mt-3 rounded-xl border border-richblack-700 bg-richblack-800 p-3 shadow-xl md:hidden">
          <ul className="flex flex-col gap-1 text-richblack-25">
            {NavbarLinks.map((link) => (
              <li key={link.title}>
                {link.title === "Catalog" ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={isCatalogOpen}
                      onClick={() => setIsCatalogOpen((open) => !open)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left hover:bg-richblack-700"
                    >
                      {link.title}
                      <MdKeyboardArrowDown className={`transition-transform ${isCatalogOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isCatalogOpen && (
                      <div className="max-h-56 overflow-y-auto rounded-lg bg-richblack-900 p-2">
                        {subLinks.length ? subLinks.map((subLink) => (
                          <Link
                            key={subLink?._id ?? subLink?.name}
                            to={`/catalog/${subLink?.name.split(" ").join("-").toLowerCase()}`}
                            className="block rounded-md px-3 py-2 text-sm text-richblack-100 hover:bg-richblack-700"
                          >
                            {subLink.name}
                          </Link>
                        )) : (
                          <p className="px-3 py-2 text-sm text-richblack-300">No courses found</p>
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={link?.path}
                    className={`block rounded-lg px-3 py-3 hover:bg-richblack-700 ${
                      matchRoute(link?.path) ? "text-yellow-25" : ""
                    }`}
                  >
                    {link.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-richblack-700 pt-3">
            {user && user?.accountType !== "Instructor" && (
              <Link to="/dashboard/cart" className="rounded-md border border-richblack-700 p-2 text-xl text-richblack-25" aria-label={`Cart, ${totalItems} items`}>
                <AiOutlineShoppingCart />
              </Link>
            )}
            {token === null ? (
              <>
                <Link to="/login" className="rounded-md border border-richblack-700 px-4 py-2 text-sm text-richblack-100">Log in</Link>
                <Link to="/signup" className="rounded-md bg-yellow-50 px-4 py-2 text-sm font-semibold text-richblack-900">Sign up</Link>
              </>
            ) : <ProfileDropDown />}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
