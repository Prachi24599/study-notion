import { HighlightText } from './HighlightText'
import know_your_progress from "../../../assets/Images/Know_your_progress.png";
import compare_with_others from "../../../assets/Images/Compare_with_others.png";
import plan_your_lesson from "../../../assets/Images/Plan_your_lessons.png";
import { Button } from './Button';

const LearningLanguageSection = () => {
  return (
    <div className='mt-20 flex flex-col items-center gap-5 sm:mt-32'>
      <div className='text-center text-3xl font-semibold sm:text-4xl'>
          Your swiss Knife for
          <HighlightText text={"learning any language"}/>
      </div>

      <div className='mx-auto mt-2 w-full text-center text-base font-medium text-richblack-600 sm:w-[85%] lg:w-[70%]'>
          Using spin making learning multiple languages easy. with 20+ languages realistic voice-over, progress tracking, custom schedule and more.
      </div>

      <div className='mt-5 flex w-full items-center justify-center'>
        <img 
          src={know_your_progress}
          alt = "KnowYourProgressImage"
          className='w-1/3 min-w-0 object-contain md:-mr-32'
        />

         <img 
          src={compare_with_others}
          alt = "CompareWithOthersImage"
          className='w-1/3 min-w-0 object-contain'
        />

         <img 
          src={plan_your_lesson}
          alt = "PlanYourLessonImage"
          className='w-1/3 min-w-0 object-contain md:-ml-36'
        />

      </div>

      <div className='w-fit mx-auto mb-8'>
        <Button active={true} linkto={"/signup"} >
            <div>Learn more</div>
        </Button>
      </div>
    </div>
  )
}

export default LearningLanguageSection