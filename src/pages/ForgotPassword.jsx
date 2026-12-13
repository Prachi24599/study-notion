import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import { getPasswordResetToken } from '../services/operations/authAPI';

const ForgotPassword = () => {
    const dispatch = useDispatch();
    const {loading} = useSelector((state) => state.auth);
    const [email, setEmail] = useState("");
    const [emailSent, setEmailSent] = useState(false);

    const handleOnSubmit = (e) => {
        e.preventDefault();
        dispatch(getPasswordResetToken(email, setEmailSent));
    }

    return (
        <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center px-4 py-12 text-white">
            {
                loading ? (
                    <div className="text-richblack-100">Loading...</div>
                ) : (
                    <div className="w-full max-w-[450px] rounded-xl border border-richblack-700 bg-richblack-800 p-6 sm:p-8">
                        <h1 className="text-[1.875rem] font-semibold leading-[2.375rem] text-richblack-5">
                            {
                                !emailSent ? "Reset your password" : "Check your email" 
                            }
                        </h1>
                        <p className="mt-4 text-[1rem] leading-6 text-richblack-100">
                            {
                                !emailSent 
                                    ? "Have no fear. We’ll email you instructions to reset your password. If you don’t have access to your email, we can try account recovery." 
                                    : `We have sent the reset email to ${email}`
                            }
                        </p>
                        <form onSubmit={handleOnSubmit} className="mt-6 flex w-full flex-col gap-y-4">
                            {
                                !emailSent && (
                                    <label className="w-full">
                                        <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                                            Email Address <sup className="text-pink-200">*</sup>
                                        </p>
                                        <input
                                            required
                                            type="email"
                                            name="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your email address"
                                            className="w-full rounded-[0.5rem] bg-richblack-900 p-[12px] text-richblack-5 placeholder:text-richblack-400"
                                        />
                                    </label>
                                )
                            }
                            <button
                                type="submit"
                                className="mt-2 rounded-[8px] bg-yellow-50 px-[12px] py-[8px] font-medium text-richblack-900 transition-colors hover:bg-yellow-100"
                            >
                                {
                                    !emailSent ? "Reset Password" : "Resend Email"
                                }
                            </button>
                            <div className="mt-2">
                                <Link to="/login" className="text-sm font-medium text-blue-100 hover:text-blue-50">
                                    Back to login
                                </Link>
                            </div>
                        </form>
                    </div>
                )
            }
        </div>
    )
}

export default ForgotPassword;