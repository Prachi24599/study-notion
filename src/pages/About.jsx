import {HighlightText} from "../components/core/HomePage/HighlightText"
import BannerImage1 from "../assets/Images/aboutus1.webp";
import BannerImage2 from "../assets/Images/aboutus2.webp";
import BannerImage3 from "../assets/Images/aboutus3.webp";
import Quote from "../components/core/AboutPage/Quote";
import FoundingStory from "../assets/Images/FoundingStory.png";
import Stats from "../components/core/AboutPage/Stats";
import LearningGrid from "../components/core/AboutPage/LearningGrid";

const About = () => {
  return (
    <div className='text-white'>
        {/* Section 1 */}
        <section>
            <div>
                <header>
                    Driving Innovation in Online Education for a
                    <HighlightText text={"Brighter Future"}/>
                </header>
                <p>With our online coding courses, you can learn at your own pace, from anywhere in the world, and get access to a wealth of resources, including hands-on projects, quizzes, and personalized feedback from instructors. </p>
            </div>
            <div className="flex">
                <img src={BannerImage1} />
                <img src={BannerImage2} />
                <img src={BannerImage3} />
            </div>
        </section>

        {/* Section 2 */}
        <section>
            <div>
                <Quote />
            </div>
        </section>

        {/* Section 3 */}
        <section>
            <div className="flex flex-col">
                {/* Our Founding Story */}
                <div className="flex flex-row">
                    {/* Text */}
                    <div>
                        <h1>Our Founding Story</h1>
                        <p>Our e-learning platform was born out of a shared vision and passion for transforming education. It all began with a group of educators, technologists, and lifelong learners who recognized the need for accessible, flexible, and high-quality learning opportunities in a rapidly evolving digital world.</p>
                        <p>As experienced educators ourselves, we witnessed firsthand the limitations and challenges of traditional education systems. We believed that education should not be confined to the walls of a classroom or restricted by geographical boundaries. We envisioned a platform that could bridge these gaps and empower individuals from all walks of life to unlock their full potential.</p>
                    </div>
                    {/* Image */}
                    <div>
                        <img src={FoundingStory}/>
                    </div>
                </div>

                {/* Vision Misson */}
                <div className="flex">
                    {/* Left  */}
                    <div>
                        <h1>Our Vision</h1>
                        <p>With this vision in mind, we set out on a journey to create an e-learning platform that would revolutionize the way people learn. Our team of dedicated experts worked tirelessly to develop a robust and intuitive platform that combines cutting-edge technology with engaging content, fostering a dynamic and interactive learning experience.</p>
                    </div>

                    {/* Right */}
                    <div>
                        <h1>Our Mission</h1>
                        <p>our mission goes beyond just delivering courses online. We wanted to create a vibrant community of learners, where individuals can connect, collaborate, and learn from one another. We believe that knowledge thrives in an environment of sharing and dialogue, and we foster this spirit of collaboration through forums, live sessions, and networking opportunities.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Section  */}
        <Stats />

        {/* Section 5 */}
        <section>
            <LearningGrid />
        </section>
    </div>
  )
}

export default About