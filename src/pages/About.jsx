import BannerImage1 from "../assets/Images/aboutus1.webp";
import BannerImage2 from "../assets/Images/aboutus2.webp";
import BannerImage3 from "../assets/Images/aboutus3.webp";
import Quote from "../components/core/AboutPage/Quote";
import FoundingStory from "../assets/Images/FoundingStory.png";
import Stats from "../components/core/AboutPage/Stats";
import LearningGrid from "../components/core/AboutPage/LearningGrid";
import ContactForm from "../components/core/AboutPage/ContactFormSection";
import ReviewSlider from "../components/core/HomePage/ReviewSlider";
import Footer from "../components/common/Footer";

const About = () => {
  return (
    <div className='overflow-hidden text-richblack-5'>
        {/* Section 1 */}
        <section className='mx-auto flex w-11/12 max-w-6xl flex-col items-center gap-8 pb-20 pt-16 text-center lg:pb-28 lg:pt-24'>
            <div className='w-full'>
                <header className='mx-auto max-w-4xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl'>
                    Driving Innovation in Online Education for a
                    <span
                        className='bg-clip-text font-bold text-transparent'
                        style={{
                            backgroundImage: "linear-gradient(118.19deg, #1FA2FF -3.62%, #12D8FA 50.44%, #A6FFCB 104.51%)"
                        }}
                    >
                        {" "}Brighter Future
                    </span>
                </header>
                <p className='mx-auto mt-5 max-w-3xl text-base leading-7 text-richblack-300 sm:text-lg'>With our online coding courses, you can learn at your own pace, from anywhere in the world, and get access to a wealth of resources, including hands-on projects, quizzes, and personalized feedback from instructors.</p>
            </div>
            <div className='grid w-full grid-cols-1 gap-4 sm:grid-cols-3'>
                <img src={BannerImage1} alt='Online learning' className='h-64 w-full rounded-2xl object-cover shadow-lg sm:h-56 lg:h-72' />
                <img src={BannerImage2} alt='Learning with others' className='h-64 w-full rounded-2xl object-cover shadow-lg sm:h-56 lg:h-72' />
                <img src={BannerImage3} alt='Building new skills' className='h-64 w-full rounded-2xl object-cover shadow-lg sm:h-56 lg:h-72' />
            </div>
        </section>

        {/* Section 2 */}
        <section className='bg-richblack-800/60 px-6 py-16 sm:py-20'>
            <div className='mx-auto max-w-4xl text-center text-2xl font-semibold leading-relaxed sm:text-3xl'>
                <Quote />
            </div>
        </section>

        {/* Section 3 */}
        <section className='mx-auto w-11/12 max-w-6xl space-y-16 py-20 lg:py-28'>
            <div className='flex flex-col gap-16'>
                {/* Our Founding Story */}
                <div className='grid items-center gap-10 lg:grid-cols-2'>
                    {/* Text */}
                    <div className='space-y-5'>
                        <h1
                            className='bg-clip-text text-3xl font-semibold text-transparent sm:text-4xl'
                            style={{
                                backgroundImage: "linear-gradient(117.95deg, #833AB4 -2.4%, #FD1D1D 52.25%, #FCB045 106.89%)"
                            }}
                        >
                            Our Founding Story
                        </h1>
                        <p className='leading-7 text-richblack-300'>Our e-learning platform was born out of a shared vision and passion for transforming education. It all began with a group of educators, technologists, and lifelong learners who recognized the need for accessible, flexible, and high-quality learning opportunities in a rapidly evolving digital world.</p>
                        <p className='leading-7 text-richblack-300'>As experienced educators ourselves, we witnessed firsthand the limitations and challenges of traditional education systems. We believed that education should not be confined to the walls of a classroom or restricted by geographical boundaries. We envisioned a platform that could bridge these gaps and empower individuals from all walks of life to unlock their full potential.</p>
                    </div>
                    {/* Image */}
                    <div className='overflow-hidden rounded-2xl border border-richblack-700 shadow-xl'>
                        <img src={FoundingStory} alt='The founding story' className='h-full w-full object-cover' />
                    </div>
                </div>

                {/* Vision Misson */}
                <div className='grid gap-6 md:grid-cols-2'>
                    {/* Left  */}
                    <div className='rounded-2xl p-7 sm:p-9'>
                        <h1
                            className='mb-4 bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl'
                            style={{
                                backgroundImage: "linear-gradient(118.41deg, #E65C00 -6.05%, #F9D423 106.11%)"
                            }}
                        >
                            Our Vision
                        </h1>
                        <p className='leading-7 text-richblack-300'>With this vision in mind, we set out on a journey to create an e-learning platform that would revolutionize the way people learn. Our team of dedicated experts worked tirelessly to develop a robust and intuitive platform that combines cutting-edge technology with engaging content, fostering a dynamic and interactive learning experience.</p>
                    </div>

                    {/* Right */}
                    <div className='rounded-2xl p-7 sm:p-9'>
                        <h1
                            className='mb-4 bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl'
                            style={{
                                backgroundImage: "linear-gradient(118.19deg, #1FA2FF -3.62%, #12D8FA 50.44%, #A6FFCB 104.51%)"
                            }}
                        >
                            Our Mission
                        </h1>
                        <p className='leading-7 text-richblack-300'>our mission goes beyond just delivering courses online. We wanted to create a vibrant community of learners, where individuals can connect, collaborate, and learn from one another. We believe that knowledge thrives in an environment of sharing and dialogue, and we foster this spirit of collaboration through forums, live sessions, and networking opportunities.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Section  */}
        <Stats />

        {/* Section 5 */}
        <section className='mx-auto flex w-11/12 max-w-6xl flex-col gap-10 pb-20 lg:gap-16'>
            <LearningGrid />
            <ContactForm />
        </section>

        {/* Section 6 */}
        <section className='bg-richblack-800/40 px-5 py-16 sm:py-20'>
            <div className='mx-auto max-w-6xl'>
                <ReviewSlider />
            </div>
        </section>

        <Footer/>
    </div>
  )
}

export default About