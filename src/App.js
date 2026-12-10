import "./App.css";
import Navbar from "./components/common/Navbar";
import Home from "./pages/Home";
import OpenRoute from "./components/core/Auth/OpenRoute";
import AuthTemplate from "./components/core/Auth/Template";
import loginImage from "./assets/login.png";
import signupImage from "./assets/signup.png";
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
                <AuthTemplate
                  title="Join the millions learning to code with StudyNotion for free"
                  description1="Build skills for today, tomorrow and beyond."
                  description2="Education to future-proof your career."
                  image={signupImage}
                  formType="signup"
                />
              </OpenRoute>
            }
          />
          <Route
          path="login"
          element={
            <OpenRoute>
              <AuthTemplate
                title="Welcome Back"
                description1="Build skills for today, tomorrow, and beyond."
                description2="Education to future-proof your career."
                image={loginImage}
                formType="login"
              />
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
