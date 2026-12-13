import "./App.css";
import Navbar from "./components/common/Navbar";
import Home from "./pages/Home";
import OpenRoute from "./components/core/Auth/OpenRoute";
import { Routes, Route } from "react-router-dom";
import Signup from "../src/pages/Signup.jsx";
import Login from "../src/pages/Login";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "../src/pages/ForgotPassword.jsx";
import UpdatePassword from "./pages/UpdatePassword";
import VerifyEmail from "./components/core/HomePage/VerifyEmail.jsx";
import About from "./pages/About.jsx";

function App() {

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
          path="/dashboard"
          element={
            <OpenRoute>
              <Dashboard />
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
           <OpenRoute>
             <About />
           </OpenRoute>
         }
       />
      </Routes>
    </div>
  );
}

export default App;
