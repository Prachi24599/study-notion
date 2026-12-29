import { FcGoogle } from "react-icons/fc"
import { useSelector } from "react-redux"

import frameImg from "../../../assets/Images/frame.png"
import LoginForm from "./LoginForm"
import SignupForm from "./SignupForm"

function Template({ title, description1, description2, image, formType }) {
  const { loading } = useSelector((state) => state.auth)

  return (
    <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
      {loading ? (
        <div className="spinner"></div>
      ) : (
        <div className="mx-auto flex w-11/12 max-w-[1160px] flex-col-reverse items-center justify-between gap-y-10 py-8 sm:py-12 lg:flex-row lg:gap-y-0 lg:gap-x-12">
          <div className="mx-auto w-11/12 max-w-[450px] md:mx-0">
            <h1 className="text-2xl font-semibold leading-tight text-richblack-5 sm:text-3xl sm:leading-[2.375rem]">
              {title}
            </h1>
            <p className="mt-4 text-[1.125rem] leading-[1.625rem]">
              <span className="text-richblack-100">{description1}</span>{" "}
              <span className="font-edu-sa font-bold italic text-blue-100">
                {description2}
              </span>
            </p>
            {formType === "signup" ? <SignupForm /> : <LoginForm />}
            <div className="my-4 flex w-full items-center gap-x-2">
              <div className="h-px w-full bg-richblack-700" />
              <p className="font-medium leading-[1.375rem] text-richblack-700">
                OR
              </p>
              <div className="h-px w-full bg-richblack-700" />
            </div>
            <button
              type="button"
              className="mt-6 flex w-full items-center justify-center gap-x-2 rounded-[8px] border border-richblack-700 px-[12px] py-[8px] font-medium text-richblack-100"
            >
              <FcGoogle />
              <span>Sign in with Google</span>
            </button>
          </div>
          <div className="relative mx-auto w-11/12 max-w-[450px] md:mx-0">
            <img
              src={frameImg}
              alt="Pattern"
              width={558}
              height={504}
              loading="lazy"
              className="h-auto w-full"
            />
            <img
              src={image}
              alt="Students"
              width={558}
              height={504}
              loading="lazy"
              className="absolute -top-3 right-3 z-10 h-auto w-[calc(100%-1.5rem)] sm:-top-4 sm:right-4 sm:w-[calc(100%-2rem)]"
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default Template