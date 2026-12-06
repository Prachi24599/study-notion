import React from "react";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-1 justify-center items-center text-white text-3xl h-full">
      {/* Section 1 */}
      <div className="relative mx-auto flex flex-col w-11/12 items-center text-white justify-between">
        
        <Link to={"/signup"}>
            <div className="mx-auto rounded-full bg-richblack-800 font-bold text-richblack-200 transition-all 
            duration-200 hover:scale-95 w-fit mt-16 p-1 group">
              <div className="flex flex-row gap-2 items-center rounded-full px-10 py-[5px] group-hover:bg-richblack-900">
                <p>Become an Instructor</p>
                <FiArrowRight />
              </div>
            </div>
        </Link> 

        
      </div>
      {/* Section 2 */}
      {/* Section 3 */}
      {/* Footer */}

    </div>
  );
};  

export default Home;
