import React from 'react'
import * as Icons from "react-icons/vsc"
import { matchPath, NavLink, useLocation } from 'react-router-dom';

const SidebarLink = ({link, iconName}) => {
    const Icon = Icons[iconName];
    const location = useLocation();
    const matchRoute = (route) => {
        return matchPath({path:route}, location.pathname);
    }
    const isActive = Boolean(matchRoute(link.path));

    return (
        <NavLink
            to={link.path}
            className={`relative flex shrink-0 items-center gap-x-2 whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors md:px-8 md:py-2 ${
                isActive
                    ? "bg-yellow-800 text-yellow-50"
                    : "text-richblack-300 hover:bg-richblack-700 hover:text-richblack-25"
            }`}
        >
            <span
                className={`absolute left-0 top-0 h-full w-[0.2rem] bg-yellow-50 transition-opacity ${
                    isActive ? "opacity-100" : "opacity-0"
                }`}
            />
            <Icon aria-hidden="true" className="text-lg" />
            <span>{link.name}</span>
        </NavLink>
    )
}

export default SidebarLink;