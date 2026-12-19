import "./App.css";
import Navbar from "./components/common/Navbar";
import Home from "./pages/Home";
import OpenRoute from "./components/core/Auth/OpenRoute";
import { Routes, Route } from "react-router-dom";
import Signup from "../src/pages/Signup.jsx";
import Login from "../src/pages/Login";
import ForgotPassword from "../src/pages/ForgotPassword.jsx";
import UpdatePassword from "./pages/UpdatePassword";
import VerifyEmail from "./components/core/HomePage/VerifyEmail.jsx";
import About from "./pages/About.jsx";
import MyProfile from "./components/core/Dashboard/MyProfile.jsx";
import PrivateRoute from "./components/core/Auth/PrivateRoute.jsx";
import Error from "./pages/Error.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Contact from "./pages/Contact.jsx";
import EnrolledCourses from "./components/core/Dashboard/EnrolledCourses.jsx";
import Cart from "./components/core/Dashboard/Cart/index.jsx";
import Settings from "./components/core/Dashboard/Settings/index.jsx";
import { ACCOUNT_TYPE } from "./utils/constants.js";
import { useSelector } from "react-redux";
import AddCourse from "./components/core/Dashboard/AddCourse/index.jsx";

function App() {

  const {user} = useSelector((state) => state.profile)
  return (
    <div className="w-screen min-h-screen bg-richblack-900 flex flex-col font-inter">
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/signup"
          element={
            <OpenRoute>
              <Signup />
            </OpenRoute>
          }
        />
        <Route
          path="/login"
          element={
            <OpenRoute>
              <Login />
            </OpenRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <OpenRoute>
                <ForgotPassword/>
            </OpenRoute>
          } 
        />
       <Route
          path="/update-password/:id"
          element={
            <OpenRoute>
             <UpdatePassword />
            </OpenRoute>
          } 
        />
       <Route
         path="/verify-email"
         element={
           <OpenRoute>
             <VerifyEmail />
           </OpenRoute>
         }
       />
       <Route
         path="/about"
         element={
             <About />
         }
       />
       <Route
         element={
           <PrivateRoute>
             <Dashboard />
           </PrivateRoute>
         }
       >
         <Route path="/dashboard/my-profile" element={<MyProfile />} />
          <Route path="dashboard/settings" element={<Settings/>}/>
        
          {
            user?.accountType === ACCOUNT_TYPE.STUDENT && (
              <>
                <Route path="dashboard/enrolled-courses" element={<EnrolledCourses/>} />
                <Route path="dashboard/cart" element={<Cart/>} />
              </>
            )
          }
          {
            user?.accountType === ACCOUNT_TYPE.INSTRUCTOR && (
              <>
                <Route path="dashboard/add-course" element={<AddCourse/>} />
              </>
            )
          }
       </Route>
       <Route 
        path="/contact" 
        element={<Contact />} 
       />

       <Route
          path="*"
          element={
            <Error />
          }
       />
      </Routes>
    </div>
  );
}

export default App;

// OpenRoute - Even if we are not logged in, we are able to access that path
// PrivateRoute - User needs to be logged in to access this path
