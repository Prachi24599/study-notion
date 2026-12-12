import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { resetPassword } from '../services/operations/authAPI';
import { useLocation } from 'react-router-dom';
import { FiEye } from "react-icons/fi";
import { FiEyeOff } from "react-icons/fi";

const UpdatePassword = () => {t
    const dispatch = useDispatch();
    const location = useLocation();

    const {loading} = useSelector((state) => state.auth);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        password : "",
        confirmPassword : ""
    }); 
    const {password, confirmPassword} = formData();

    const handleOnChange = (e) => {
        setFormData((prevData) => (
            {
                ...prevData,
                [e.target.value] : e.target.value
            }
        ))
    }

    const handleOnSubmit = (e) => {
        e.preventDefault();
        const location = location.pathname.split("/").at(-1);
        dispatch(resetPassword(password, confirmPassword));
    }

    return (
        <div>
            {
                loading ? (
                    <div>Loading...</div>
                ) : (
                    <div>
                        <h1>Choose new password</h1>
                        <p>Almost done. Enter your new password and youre all set.</p>
                        <form onSubmit={handleOnSubmit}>
                            <label>
                                <p>New Password <sup>*</sup></p>
                                <input 
                                    required
                                    type={showPassword ? "text" : "password"}
                                    name='password'
                                    value={password}
                                    onChange={handleOnChange}
                                />
                            </label>
                            <span>
                                {
                                    showPassword ? <FiEyeOff/> : <FiEye/> 
                                }
                            </span>

                            <label>
                                <p>Confirm New Password <sup>*</sup></p>
                                <input 
                                    required
                                    type={showConfirmPassword ? "text" : "password"}
                                    name='confirm password'
                                    value={confirmPassword}
                                    onChange={handleOnChange}
                                />
                            </label>
                            <span>
                                {
                                    showConfirmPassword ? <FiEyeOff/> : <FiEye/>
                                }
                            </span>
                        </form>
                    </div>
                )
            }
        </div>
    )
}

export default UpdatePassword