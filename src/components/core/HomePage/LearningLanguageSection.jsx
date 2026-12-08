import { HighlightText } from './HighlightText'
import know_your_progress from "../../../assets/Images/Know_your_progress.png";
import compare_with_others from "../../../assets/Images/Compare_with_others.png";
import plan_your_lesson from "../../../assets/Images/Plan_your_lessons.png";
import { Button } from './Button';

const LearningLanguageSection = () => {
  return (
    <div className='flex flex-col gap-5 mt-32 items-center'>
      <div className='text-4xl font-semibold text-center'>
          Your swiss Knife for
          <HighlightText text={"learning any language"}/>
      </div>

      <div className='text-center text-richblack-600 mx-auto text-base mt-2 font-medium w-[70%]'>
          Using spin making learning multiple languages easy. with 20+ languages realistic voice-over, progress tracking, custom schedule and more.
      </div>

      <div className='flex flex-row items-center justify-center mt-5'>
        <img 
          src={know_your_progress}
          alt = "KnowYourProgressImage"
          className='object-contain -mr-32'
        />

         <img 
          src={compare_with_others}
          alt = "CompareWithOthersImage"
          className='object-contain'
        />

         <img 
          src={plan_your_lesson}
          alt = "PlanYourLessonImage"
          className='object-contain -ml-36'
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