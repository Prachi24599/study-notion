import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { resetPassword } from '../services/operations/authAPI'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FiArrowLeft } from "react-icons/fi";
import { FiEye } from "react-icons/fi";
import { FiEyeOff } from "react-icons/fi";

const UpdatePassword = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id: token } = useParams();

    const {loading} = useSelector((state) => state.auth);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        password : "",
        confirmPassword : ""
    }); 
    const {password, confirmPassword} = formData;

    const handleOnChange = (e) => {
        setFormData((prevData) => (
            {
                ...prevData,
                [e.target.name] : e.target.value
            }
        ))
    }

    const handleOnSubmit = (e) => {
        e.preventDefault();
        dispatch(resetPassword(password, confirmPassword, token, navigate));
    }

    return (
        <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center px-4 py-12 text-white">
            {
                loading ? (
                    <div className="text-richblack-100">Loading...</div>
                ) : (
                    <div className="w-full max-w-[450px] rounded-xl border border-richblack-700 bg-richblack-800 p-6 sm:p-8">
                        <h1 className="text-[1.875rem] font-semibold leading-[2.375rem] text-richblack-5">
                            Choose a new password
                        </h1>
                        <p className="mt-4 text-[1rem] leading-6 text-richblack-100">
                            Almost done. Enter your new password and you’re all set.
                        </p>
                        <form onSubmit={handleOnSubmit} className="mt-6 flex w-full flex-col gap-y-4">
                            <label className="relative w-full">
                                <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                                    New Password <sup className="text-pink-200">*</sup>
                                </p>
                                <input 
                                    required
                                    type={showPassword ? "text" : "password"}
                                    name='password'
                                    value={password}
                                    onChange={handleOnChange}
                                    placeholder='Enter new password'
                                    className="w-full rounded-[0.5rem] bg-richblack-900 p-[12px] pr-12 text-richblack-5 placeholder:text-richblack-400"
                                />
                            <button
                                type="button"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="absolute right-3 top-[38px] cursor-pointer text-richblack-100"
                                onClick={() => setShowPassword((prev) => !prev)}
                            >
                                {
                                    showPassword 
                                        ? <FiEyeOff fontSize={24}/> 
                                        : <FiEye fontSize={24}/> 
                                }
                            </button>
                            </label>

                            <label className="relative w-full">
                                <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                                    Confirm New Password <sup className="text-pink-200">*</sup>
                                </p>
                                <input 
                                    required
                                    type={showConfirmPassword ? "text" : "password"}
                                    name='confirmPassword'
                                    value={confirmPassword}
                                    onChange={handleOnChange}
                                    placeholder='Confirm new password'
                                    className="w-full rounded-[0.5rem] bg-richblack-900 p-[12px] pr-12 text-richblack-5 placeholder:text-richblack-400"
                                />
                            <button
                                type="button"
                                aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                                className="absolute right-3 top-[38px] cursor-pointer text-richblack-100"
                                onClick={() => setShowConfirmPassword((prev) => !prev)}
                            >
                                {
                                    showConfirmPassword 
                                        ? <FiEyeOff fontSize={24}/> 
                                        : <FiEye fontSize={24}/>
                                }
                            </button>
                            </label>
                            <button
                                type="submit"
                                className="mt-2 rounded-[8px] bg-yellow-50 px-[12px] py-[8px] font-medium text-richblack-900 transition-colors hover:bg-yellow-100"
                            >
                                Reset Password
                            </button>
                            <div className="mt-2">
                                <Link to="/login" className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-richblack-25">
                                    <FiArrowLeft aria-hidden="true" />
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

export default UpdatePassword