import React, { useState } from 'react'
import { sidebarLinks } from '../../../data/dashboard-links';
import { logout } from '../../../services/operations/authAPI';
import { useDispatch, useSelector } from 'react-redux';
import SidebarLink from "./SidebarLink";
import { VscSignOut } from 'react-icons/vsc';
import { useNavigate } from 'react-router-dom';
import ConfirmationModal from '../../common/ConfirmationModal';

const Sidebar = () => {
    const {user, loading : profileLoading} = useSelector((state) => state.profile);
    const {loading : authLoading} = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [confirmationModal, setConfirmationModal] = useState(null);

    if(profileLoading || authLoading) {
        return (
            <div className='mt-10'>
                Loading...
            </div>
        )
    }

    return (
        <aside className="flex w-full min-w-0 flex-col border-b border-richblack-700 bg-richblack-800 py-3 md:h-[calc(100vh-3.5rem)] md:min-w-[250px] md:w-auto md:border-b-0 md:border-r md:py-10">
            <nav aria-label="Dashboard navigation" className="flex min-w-0 flex-row overflow-x-auto md:flex-col">
                {sidebarLinks.map((link) => {
                    if (link.type && user?.accountType !== link.type) return null;
                    return (
                        <SidebarLink key={link.id} link={link} iconName={link.icon} />
                    );
                })}
            </nav>

            <div className="mx-auto my-2 hidden h-px w-10/12 bg-richblack-600 md:my-6 md:block" />

            <div className="flex flex-row items-center gap-1 md:flex-col md:items-stretch">
                <SidebarLink
                    link={{name: "Settings", path: "/dashboard/settings"}}
                    iconName="VscSettingsGear"
                />
                <button
                    type="button"
                    onClick={() => setConfirmationModal({
                        text1: "Are you sure?",
                        text2: "You will be logged out of your account",
                        btn1Text: "Logout",
                        btn2Text: "Cancel",
                        btn1Handler: () => dispatch(logout(navigate)),
                        btn2Handler: () => setConfirmationModal(null)
                    })}
                    className="flex items-center gap-x-2 px-8 py-2 text-left text-sm font-medium text-richblack-300 transition-colors hover:bg-richblack-700 hover:text-richblack-25"
                >
                    <VscSignOut aria-hidden="true" className="text-lg" />
                    <span>Log Out</span>
                </button>
            </div>

            {confirmationModal && <ConfirmationModal modalData={confirmationModal} />}
        </aside>
    )
}

export default Sidebar;