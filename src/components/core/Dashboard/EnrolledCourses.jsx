import { useEffect, useState } from "react"
import { FiBookOpen, FiClock } from "react-icons/fi"
import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import ProgressBar from "@ramonak/react-progress-bar"

import { getUserEnrolledCourses } from "../../../services/operations/profileAPI"

const EnrolledCourses = () => {
  const { token } = useSelector((state) => state.auth)
  const [enrolledCourses, setEnrolledCourses] = useState(null)

  useEffect(() => {
    let isMounted = true

    const fetchEnrolledCourses = async () => {
      try {
        const courses = await getUserEnrolledCourses(token)
        if (isMounted) {
          setEnrolledCourses(courses)
        }
      } catch (error) {
        console.log("Unable to fetch enrolled courses!", error)
        if (isMounted) {
          setEnrolledCourses([])
        }
      }
    }

    fetchEnrolledCourses()
    return () => {
      isMounted = false
    }
  }, [token])

  return (
    <main className="text-richblack-5">
      <header className="mb-8 border-b border-richblack-700 pb-6">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-yellow-50">
          Your learning
        </p>
        <h1 className="text-3xl font-semibold sm:text-4xl">Enrolled Courses</h1>
        <p className="mt-3 text-richblack-300">
          Continue your courses and track your learning progress.
        </p>
      </header>

      {enrolledCourses === null ? (
        <div
          role="status"
          aria-label="Loading enrolled courses"
          className="space-y-4"
        >
          {[0, 1].map((item) => (
            <div
              key={item}
              className="flex animate-pulse flex-col gap-5 rounded-xl border border-richblack-700 bg-richblack-800 p-5 sm:flex-row"
            >
              <div className="aspect-video w-full rounded-lg bg-richblack-700 sm:w-48" />
              <div className="flex flex-1 flex-col gap-4 py-1">
                <div className="h-5 w-2/3 rounded bg-richblack-700" />
                <div className="h-4 w-full rounded bg-richblack-700" />
                <div className="h-2 w-full rounded bg-richblack-700" />
              </div>
            </div>
          ))}
        </div>
      ) : enrolledCourses.length === 0 ? (
        <section className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-richblack-600 bg-richblack-800/70 px-6 py-12 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-richblack-700 text-yellow-50">
            <FiBookOpen aria-hidden="true" className="text-3xl" />
          </div>
          <h2 className="text-2xl font-semibold">No courses yet</h2>
          <p className="mt-2 max-w-md text-richblack-300">
            Once you enroll in a course, you&apos;ll find it here and can pick up
            right where you left off.
          </p>
          <Link
            to="/"
            className="mt-6 rounded-lg bg-yellow-50 px-5 py-3 font-semibold text-richblack-900 transition-colors hover:bg-yellow-25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-50"
          >
            Explore courses
          </Link>
        </section>
      ) : (
        <section aria-label="Your enrolled courses" className="space-y-4">
          <div className="hidden grid-cols-[minmax(0,1.4fr)_0.6fr_0.8fr] gap-6 px-5 text-sm font-medium text-richblack-300 md:grid">
            <p>Course</p>
            <p>Duration</p>
            <p>Progress</p>
          </div>
          {enrolledCourses.map((course, index) => {
            const progress = Math.min(
              100,
              Math.max(0, Number(course?.progressPercentage) || 0)
            )

            return (
              <article
                key={course?._id ?? index}
                className="grid gap-5 rounded-xl border border-richblack-700 bg-richblack-800 p-4 shadow-lg shadow-black/10 transition-colors hover:border-richblack-600 sm:p-5 md:grid-cols-[minmax(0,1.4fr)_0.6fr_0.8fr] md:items-center md:gap-6"
              >
                <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center">
                  <img
                    src={course?.thumbnail}
                    alt={`${course?.courseName ?? "Course"} thumbnail`}
                    className="aspect-video w-full rounded-lg border border-richblack-700 object-cover sm:w-40"
                  />
                  <div className="min-w-0">
                    <h2 className="text-lg font-semibold text-richblack-5">
                      {course?.courseName}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-richblack-300">
                      {course?.courseDescription}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-richblack-200 md:block">
                  <FiClock
                    aria-hidden="true"
                    className="shrink-0 text-yellow-50 md:hidden"
                  />
                  <span className="text-richblack-400 md:hidden">Duration:</span>
                  <p>{course?.totalDuration || "Not available"}</p>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-richblack-300 md:hidden">Progress</span>
                    <span className="font-semibold text-yellow-50">
                      {progress}%
                    </span>
                  </div>
                  <ProgressBar
                    completed={progress}
                    height="8px"
                    isLabelVisible={false}
                    bgColor="#FFD60A"
                    baseBgColor="#2C333F"
                    barContainerClassName="rounded-full"
                    completedClassName="rounded-full"
                  />
                </div>
              </article>
            )
          })}
        </section>
      )}
    </main>
  )
}

export default EnrolledCourses
