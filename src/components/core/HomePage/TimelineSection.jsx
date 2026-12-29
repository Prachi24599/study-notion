
import Logo1 from "../../../assets/TimeLineLogo/Logo1.svg"
import Logo2 from "../../../assets/TimeLineLogo/Logo2.svg"
import Logo3 from "../../../assets/TimeLineLogo/Logo3.svg"
import Logo4 from "../../../assets/TimeLineLogo/Logo4.svg"
import TimelineImage from "../../../assets/Images/TimelineImage.png"

const timeline = [
    {
      Logo : Logo1,
      heading : "Leadership",
      Description : "Fully committed to the success company"
    },
    {
      Logo : Logo2,
      heading : "Leadership",
      Description : "Fully committed to the success company"
    },
    {
      Logo : Logo3,
      heading : "Leadership",
      Description : "Fully committed to the success company"
    },
    {
      Logo : Logo4,
      heading : "Leadership",
      Description : "Fully committed to the success company"
    }
]


const TimelineSection = () => {
  return (
    <div>
      <div className='flex flex-col items-stretch gap-10 lg:flex-row lg:items-center'>
        {/* Left Side */}
        <div className='flex w-full flex-col gap-5 lg:w-[45%]'>
            {
              timeline.map((element, index) => {
                return (
                  <div className="flex flex-row gap-4 sm:gap-6" key={index}>
                      <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center bg-white">
                        <img src={element.Logo} alt="" />
                      </div>
                      <div>
                          <h2 className="font-semibold text-[18px]">{element.heading}</h2>
                          <p className="text-base">{element.Description}</p>
                      </div>
                  </div>
                )
              })
            }
        </div>

        {/* Right Side */}
        <div className="relative mx-auto mb-12 w-full max-w-2xl sm:mb-14 lg:mb-0 lg:flex-1">
            <img src={TimelineImage} 
                alt="timelineImage"
                className="h-auto w-full rounded-xl object-cover"
            />

            <div className="absolute left-1/2 top-full flex w-[94%] -translate-x-1/2 -translate-y-1/2 flex-col bg-caribbeangreen-700 text-white uppercase sm:w-[85%] sm:flex-row">
                <div className="flex items-center gap-3 border-b border-caribbeangreen-300/50 px-4 py-4 sm:w-1/2 sm:justify-center sm:border-b-0 sm:border-r sm:px-5 sm:py-6">
                    <p className="text-2xl font-bold sm:text-3xl">10</p>
                    <p className="text-xs text-caribbeangreen-300 sm:text-sm">Years of Experience</p>
                </div>

                <div className="flex items-center gap-3 px-4 py-4 sm:w-1/2 sm:justify-center sm:px-5 sm:py-6">
                    <p className="text-2xl font-bold sm:text-3xl">250</p>
                    <p className="text-xs text-caribbeangreen-300 sm:text-sm">Types of Courses</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default TimelineSection