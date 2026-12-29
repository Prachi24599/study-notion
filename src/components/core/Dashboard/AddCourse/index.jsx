import React from 'react'
import FormSteps from './FormSteps';

const AddCourse = () => {
  return (
    <main className="mx-auto w-full max-w-6xl text-richblack-5">
      <header className="mb-8 border-b border-richblack-700 pb-6">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-yellow-50">
          Instructor workspace
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Add Course</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-richblack-300 sm:text-base">
          Share your expertise by adding the details learners need to discover your course.
        </p>
      </header>

      <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
        <section className="min-w-0" aria-label="Course setup">
          <FormSteps />
        </section>

        <aside className="rounded-xl border border-richblack-700 bg-richblack-800 p-5 shadow-lg shadow-black/10 sm:p-6">
          <div className="mb-5 border-b border-richblack-700 pb-4">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-yellow-50">
              Helpful tips
            </p>
            <h2 className="mt-2 text-xl font-semibold text-richblack-5">Course checklist</h2>
          </div>
          <ul className="space-y-4 text-sm leading-6 text-richblack-200">
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-50" />
              Set the Course Price option or make it free.
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-50" />
              Standard size for the course thumbnail is 1024x576.
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-50" />
              Video section controls the course overview video.
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-50" />
              Course Builder is where you create & organize a course.
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-50" />
              Add Topics in the Course Builder section to create lessons, quizzes, and assignments.
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-50" />
              Information from the Additional Data section shows up on the course single page.
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-50" />
              Make Announcements to notify any important
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-50" />
              Notes to all enrolled students at once.
            </li>
          </ul>
        </aside>
      </div>
    </main>
  )
}

export default AddCourse;