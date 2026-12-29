import { FiArrowRight } from "react-icons/fi";
import Instructor from "../../../assets/Images/Instructor.png";
import { Button } from "./Button";
import { HighlightText } from "./HighlightText";

const InstructorSection = () => {
  return (
    <div className='mt-16 flex flex-col items-center gap-8 md:flex-row md:gap-12 lg:gap-20'>
        {/* Left Section */}
        <div className='w-full md:w-1/2'>
            <img
                src={Instructor}
                alt=""
                className="shadow-white"
            />
        </div>

        {/* Right Section */}
        <div className="flex w-full flex-col gap-6 md:w-1/2 lg:gap-10">
            <div className="text-3xl font-semibold sm:text-4xl">
                Become an <HighlightText text={"Instructor"}/>
            </div>

            <p className="w-full font-medium text-[16px] text-richblack-300 md:w-[90%]">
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