import { useState } from "react"
import OTPInput from "react-otp-input"
import { FiArrowLeft } from "react-icons/fi"
import { useDispatch, useSelector } from "react-redux"
import { Link, Navigate, useNavigate } from "react-router-dom"
import { sendOtp, signUp } from "../../../services/operations/authAPI"

const VerifyEmail = () => {
    const { loading, signupData } = useSelector((state) => state.auth)
    const dispatch = useDispatch()
    const [otp, setOtp] = useState("")
    const navigate = useNavigate()

    const handleOnSubmit = (e) => {
        e.preventDefault()

        const {
            accountType,
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
        } = signupData

        dispatch(
            signUp(
                accountType,
                firstName,
                lastName,
                email,
                password,
                confirmPassword,
                otp,
                navigate
            )
        )
    }

    if (!signupData) {
        return <Navigate to="/signup" replace />
    }

    return (
        <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center px-4 py-12 text-white">
            {loading ? (
                <div className="text-richblack-100">Loading...</div>
            ) : (
                <div className="w-full max-w-[450px] rounded-xl border border-richblack-700 bg-richblack-800 p-6 sm:p-8">
                    <h1 className="text-[1.875rem] font-semibold leading-[2.375rem] text-richblack-5">
                        Verify your email
                    </h1>
                    <p className="mt-4 text-[1rem] leading-6 text-richblack-100">
                        A verification code has been sent to{" "}
                        <span className="font-medium text-richblack-5">
                            {signupData?.email}
                        </span>
                        . Enter the code below.
                    </p>
                    <form onSubmit={handleOnSubmit} className="mt-6 flex w-full flex-col gap-y-6">
                        <OTPInput
                            value={otp}
                            onChange={setOtp}
                            numInputs={6}
                            inputType="tel"
                            shouldAutoFocus
                            containerStyle="flex w-full justify-between gap-0 sm:gap-2 md:gap-1"
                            inputStyle="h-14 w-30 rounded-lg border border-richblack-600 bg-richblack-900 text-center text-xl font-semibold text-richblack-5 focus:border-yellow-50 focus:outline-none sm:h-16 sm:w-14 sm:text-2xl md:w-[3.75rem]"
                            renderInput={(props) => <input {...props} />}
                        />
                        <button
                            type="submit"
                            disabled={otp.length !== 6}
                            className="rounded-[8px] bg-yellow-50 px-[12px] py-[10px] font-medium text-richblack-900 transition-colors hover:bg-yellow-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Verify Email
                        </button>
                    </form>
                    <div className="mt-6 flex flex-col gap-4 border-t border-richblack-700 pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <Link
                            to="/login"
                            className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-richblack-25"
                        >
                            <FiArrowLeft aria-hidden="true" />
                            Back to login
                        </Link>
                        <button
                            type="button"
                            onClick={() => dispatch(sendOtp(signupData.email, navigate))}
                            className="text-left text-sm font-medium text-blue-100 hover:text-blue-50 sm:text-right"
                        >
                            Resend code
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default VerifyEmail