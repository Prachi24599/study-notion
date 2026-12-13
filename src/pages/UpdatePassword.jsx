import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { resetPassword } from '../services/operations/authAPI'
import { Link, useNavigate, useParams } from 'react-router-dom'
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
        <div className='text-white'>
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
                                    placeholder='Enter new password'
                                />
                            </label>
                            <span className='cursor-pointer' onClick={() => setShowPassword((prev) => !prev)}>
                                {
                                    showPassword 
                                        ? <FiEyeOff fontSize={24}/> 
                                        : <FiEye fontSize={24}/> 
                                }
                            </span>

                            <label>
                                <p>Confirm New Password <sup>*</sup></p>
                                <input 
                                    required
                                    type={showConfirmPassword ? "text" : "password"}
                                    name='confirmPassword'
                                    value={confirmPassword}
                                    onChange={handleOnChange}
                                    placeholder='Confirm new password'
                                />
                            </label>
                            <span className='cursor-pointer' onClick={() => setShowConfirmPassword((prev) => !prev)}>
                                {
                                    showConfirmPassword 
                                        ? <FiEyeOff fontSize={24}/> 
                                        : <FiEye fontSize={24}/>
                                }
                            </span>
                            <button type='submit'>
                                Reset Password
                            </button>
                            <div>
                                <Link to="/login">
                                    <p>Back to login</p>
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