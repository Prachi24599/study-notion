import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/core/Dashboard/Sidebar";

const Dashboard = () => {
  const {loading : authLoading} = useSelector((state) => state.auth);
  const {loading : profileLoading} = useSelector((state) => state.profile)

  if(profileLoading || authLoading){
      return (
        <div className="mt-10">
          Loading...
        </div>
      )
  }

  return (
    <div className="relative flex min-h-[calc(100vh-3.5rem)] flex-col md:flex-row">
      <Sidebar />
      <main className="min-h-0 min-w-0 flex-1 overflow-auto md:h-[calc(100vh-3.5rem)]">
        <div className="mx-auto w-11/12 max-w-[1000px] py-6 sm:py-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
