import { FiArrowRight } from "react-icons/fi";
import Instructor from "../../../assets/Images/Instructor.png";
import { Button } from "./Button";
import { HighlightText } from "./HighlightText";

const InstructorSection = () => {
  return (
    <div className='flex flex-row gap-20 items-center mt-16'>
        {/* Left Section */}
        <div className='w-[50%]'>
            <img
                src={Instructor}
                alt=""
                className="shadow-white"
            />
        </div>

        {/* Right Section */}
        <div className="w-[50%] flex flex-col gap-10">
            <div className="text-4xl font-semibold w-[50%]">
                Become an <HighlightText text={"Instructor"}/>
            </div>

            <p className="font-medium text-[16px] w-[90%] text-richblack-300 ">
                Instructors from around the world teach millions of students on StudyNotion. We provide the tools and skills to teach what you love.
            </p>

            <div className="w-fit">
                <Button active={true} linkto={"/signup"}>
                    <div className="flex flex-row gap-2 items-center">
                        Start learning today 
                        <FiArrowRight />
                    </div>
                </Button>
            </div>
           
        </div>
    </div>
  )
}

export default InstructorSection