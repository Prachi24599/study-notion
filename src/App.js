import "./App.css";
import Navbar from "./components/common/Navbar";
import Home from "./pages/Home";
import OpenRoute from "./components/core/Auth/OpenRoute";
import Login from "../src/components/core/Auth/LoginForm";
import Signup from "../src/components/core/Auth/SignupForm";
import { Routes, Route } from "react-router-dom";

function App() {

  return (
    <div className="w-screen min-h-screen bg-richblack-900 flex flex-col font-inter">
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
            path="signup"
            element={
              <OpenRoute>
                <Signup />
              </OpenRoute>
            }
          />
          <Route
          path="login"
          element={
            <OpenRoute>
              <Login />
            </OpenRoute>
          }
        />
        {/* <Route
          path="/dashboard"
          element={
            <OpenRoute>
              <Dashboard />
            </OpenRoute>
          }
        /> */}
      </Routes>
    </div>
  );
}

export default App;
