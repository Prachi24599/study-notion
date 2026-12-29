import React from "react";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { HighlightText } from "../components/core/HomePage/HighlightText.jsx";
import { Button } from "../components/core/HomePage/Button.jsx";
import Banner from "../assets/Images/banner.mp4";
import CodeBlocks from "../components/core/HomePage/CodeBlocks.jsx";
import TimelineSection from "../components/core/HomePage/TimelineSection.jsx";
import LearningLanguageSection from "../components/core/HomePage/LearningLanguageSection.jsx";
import InstructorSection from "../components/core/HomePage/InstructorSection.jsx";
import ExploreMore from "../components/core/HomePage/ExploreMore.jsx";
import ReviewSlider from "../components/core/HomePage/ReviewSlider.jsx";
import Footer from "../components/common/Footer";

const Home = () => {
  return (
    <div>
      {/* Section 1 */}
      <div className="relative mx-auto flex flex-col w-11/12 items-center max-w-maxContent text-white justify-between">

        <Link to={"/signup"}>
            <div className="mx-auto rounded-full bg-richblack-800 font-bold text-richblack-200 transition-all 
            duration-200 hover:scale-95 hover:shadow-lg hover:shadow-blue-200/30 w-fit mt-16 p-1 group shadow-lg shadow-blue-200/20">
              <div className="flex flex-row gap-2 items-center rounded-full px-10 py-[5px] group-hover:bg-richblack-900">
                <p>Become an Instructor</p>
                <FiArrowRight />
              </div>
            </div>
        </Link> 

        <div className="mt-7 text-center text-3xl font-semibold sm:text-4xl">
          Empower Your Future with
          <HighlightText text={"Coding Skills"}></HighlightText>
        </div>

        <div className="mt-4 w-full text-center text-base font-bold text-richblack-300 sm:w-[90%] sm:text-lg">
          With our online coding courses, you can learn at your own pace, from anywhere in the world, and get access to a wealth of resources, including hands-on projects, quizzes, and personalized feedback from instructors. 
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-7">
            <Button active={true} linkto={"/signup"}>
              Learn More
            </Button>

            <Button active={false} linkto={"/login"}>
              Book a Demo
            </Button>
        </div>

        <div className="mx-3 my-14 w-full max-w-5xl overflow-hidden rounded-xl border border-richblack-700 shadow-2xl shadow-blue-200/20">
          <video className="block h-auto w-full" muted loop autoPlay>
              <source src={Banner} type="video/mp4"/>
          </video>
        </div>
        
        
        {/* Code Section 1 */}
        <div className="w-full">
          <CodeBlocks 
            position={"lg:flex-row"}
            heading={
              <div className="text-4xl font-semibold">
                  Unlock Your
                  <HighlightText text={"coding potential "}/>
                  with our online courses
              </div>
            }
            subheading={"Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you."}
            ctabtn1={
              {
                btnText : "Try it Yourself",
                linkto : "/signup",
                active : true
              }
            }
            ctabtn2={
              {
                btnText : "Learn more",
                linkto : "/login",
                active : false
              }
            }

            codeblock={`<!DOCTYPE html>\n<html>\n<head>\n<title>Example</title>\n<link rel="stylesheet"href="styles.css">\n</head>\n<body>\n<h1><a href="/">Header</a></h1>\n<nav>\n<a href="one/">One</a><ahref="two/">Two</a><a href="three/">Three</a>\n</nav>\n</body>\n<html>
              `}

            codeColor={"text-yellow-25"}
          />
        </div>

         {/* Code Section 2 */}
        <div className="w-full">
          <CodeBlocks 
            position={"lg:flex-row-reverse"}
            heading={
              <div className="text-4xl font-semibold">
                  Start
                  <HighlightText text={"coding in seconds"}/>
              </div>
            }
            subheading={"Go ahead, give it a try. Our hands-on learning environment means you'll be writing real code from your very first lesson."}
            ctabtn1={
              {
                btnText : "Continue Lesson",
                linkto : "/login",
                active : true
              }
            }
            ctabtn2={
              {
                btnText : "Learn More",
                linkto : "/login",
                active : false
              }
            }

            codeblock={`<!DOCTYPE html>\n<html>\n<head>\n<title>Example</title>\n<link rel="stylesheet"href="styles.css">\n</head>\n<body>\n<h1><a href="/">Header</a></h1>\n<nav>\n<a href="one/">One</a><ahref="two/">Two</a><a href="three/">Three</a>\n</nav>\n</body>\n<html>
              `}

            codeColor={"text-yellow-25"}
          />
        </div>

        <ExploreMore/>
      </div>

      {/* Section 2 */}
      <div className="bg-pure-greys-5 text-richblack-700">
          <div className="homepage_bg h-[240px] sm:h-[333px]">
              <div className="mx-auto flex w-11/12 max-w-maxContent items-center justify-center gap-5 pt-20 sm:pt-32">
                  <div className="flex flex-col gap-4 text-black sm:flex-row sm:gap-7">
                      <Button active={true} linkto={"/signup"}>
                          <div className="flex flex-row items-center gap-2">
                            Explore Full Catalog
                            <FiArrowRight/>
                          </div>
                      </Button>
                      <Button active={false} linkto={"/signup"}>
                        <div>
                          Learn more
                        </div>
                      </Button>
                  </div>
              </div>
          </div>

          <div className="mx-auto w-11/12 max-w-maxContent flex flex-col items-center justify-center gap-5">
            <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-2 mt-10 mb-10">

              <div className="text-4xl font-semibold">
                Get the skils you need for a
                <HighlightText text="Job that is in demand"/>
              </div>

              <div className="flex flex-col gap-10 items-start">
                <div className="text-[16px]">
                  The modern StudyNotion is the dictates its own terms. Today, to be a competitive specialist requires more than professional skills.
                </div>
                {/* <div className="w-[30%]"> */}
                  <Button active={true} linkto={"/signup"}>
                    <div>
                      Learn more
                    </div>
                  </Button>
                {/* </div> */}
                
              </div>

            </div>

            <TimelineSection />

            <LearningLanguageSection />
          </div>

      </div>


      {/* Section 3 */}
      <div className="mx-auto flex w-11/12 max-w-maxContent flex-col items-center justify-between gap-8 bg-richblack-900 text-white">
            <InstructorSection />
            <ReviewSlider />
      </div>

      <Footer />
    </div>
  );
};  

export default Home;
