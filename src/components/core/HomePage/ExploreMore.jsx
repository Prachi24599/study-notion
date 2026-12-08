import React, { useState } from 'react'
import { HomePageExplore } from '../../../data/homepage-explore';
import {HighlightText} from "./HighlightText";
import CourseCard from './CourseCard';

const tabsName = [
    "Free",
    "New to coding",
    "Most popular",
    "Skills paths",
    "Career paths"
]

const ExploreMore = () => {
  const [currentTab, setCurrentTab] = useState(tabsName[0]);
  const [courses, setCourses] = useState(HomePageExplore[0].courses);
  const [currentCard, setCurrentCard] = useState(HomePageExplore[0].courses[0].heading);
  
  const setMyCards = (value) => {
    setCurrentTab(value);
    const result = HomePageExplore.filter((course) => course.tag === value);
    setCourses(result[0].courses);
    setCurrentCard(result[0].courses[0].heading);
  }

  return (
    <div>
      <div className='text-4xl font-semibold text-center'> 
        Unlock the <HighlightText text={"Power of Code"} />
      </div>

      <p className='text-center text-richblack-300 text-lg mt-3'>
        Learn to build anything you can imagine
      </p>

      <div className="mx-auto my-8 flex w-fit max-w-full flex-wrap justify-center rounded-full bg-richblack-800 px-1 py-1">
        {
          tabsName.map((element, index) => {
            return (
              <div className={`text-16px flex flex-row items-center gap-2
                ${currentTab === element 
                  ? "bg-richblack-900 text-richblack-5 font-medium" 
                  : "text-richblack-200"} rounded-full duration-200 cursor-pointer hover:bg-richblack-500 hover:text-richblack-5 px-3 py-1`}
                  key={index}
                  onClick={() => setMyCards(element)}
                  >
                 {element}
              </div>
            )
          })
        }
      </div>

      {/* Course Card */}
      <div className="mx-auto mt-10 flex w-full flex-wrap justify-center gap-6">
        {
          courses.map((element, index) => (
              <CourseCard 
                key={index}
                cardData={element}
                currentCard={currentCard}
                setCurrentCard={setCurrentCard}
              />
          ))
        }
      </div>

    </div>
  )
}

export default ExploreMore