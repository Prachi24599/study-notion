import React from 'react'
import { FaCheck } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import CourseInformationForm from './CourseInformation/CourseInformationForm';

const FormSteps = () => {
    const {step} = useSelector((state) => state.course);
    const steps = [
        {
            id: 1,
            title: "Course Information",
        },
        {
            id: 2,
            title: "Course Builder",
        },
        {
            id: 3,
            title: "Publish",
        }
    ]
    return (
        <div className="space-y-6">
            <nav aria-label="Course creation progress" className="rounded-xl border border-richblack-700 bg-richblack-800 px-4 py-5 sm:px-6">
                <ol className="flex items-start">
                    {steps.map((item, index) => {
                        const isComplete = step > item.id;
                        const isCurrent = step === item.id;

                        return (
                            <li
                                key={item.id}
                                aria-current={isCurrent ? "step" : undefined}
                                className={`relative flex min-w-0 flex-1 flex-col items-center text-center ${
                                    index < steps.length - 1
                                        ? `after:absolute after:left-1/2 after:top-5 after:h-px after:w-[calc(150%)] ${
                                            isComplete ? "after:bg-yellow-200" : "after:bg-richblack-600"
                                        }`
                                        : ""
                                }`}
                            >
                                <span
                                    className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition-colors ${
                                        isCurrent
                                            ? "border-yellow-50 bg-yellow-50 text-richblack-900 shadow-[0_0_0_4px_rgba(255,214,10,0.12)]"
                                            : isComplete
                                                ? "border-yellow-200 bg-yellow-200 text-richblack-900"
                                                : "border-richblack-600 bg-richblack-900 text-richblack-300"
                                    }`}
                                >
                                    {isComplete ? <FaCheck aria-hidden="true" /> : item.id}
                                </span>
                                <span className={`mt-3 px-1 text-xs font-medium sm:text-sm ${
                                    isCurrent ? "text-yellow-50" : "text-richblack-300"
                                }`}>
                                    {item.title}
                                </span>
                            </li>
                        )
                    })}
                </ol>
            </nav>
            {step === 1 && <CourseInformationForm />}
            {/* {step === 2 && <CourseBuilderForm />}
            {step === 3 && <PublishCourse />} */}
        </div>
    )
}

export default FormSteps;