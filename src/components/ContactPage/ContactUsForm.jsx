import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { contactusEndpoint } from '../../services/apis';
import { apiConnector } from '../../services/apiconnector';
import CountryCode from "../../data/countrycode.json";

const ContactUsForm = () => {
    const [loading, setLoading] = useState(false);
    const {
        register, 
        handleSubmit,
        reset,
        formState : {errors, isSubmitSuccessful}
        } = useForm();  

    useEffect(() => {
        if(isSubmitSuccessful) {
            reset({
                email : "",
                firstName : "",
                lastName : "",
                message : "",
                phoneNo : ""
            })
        }
    }, [isSubmitSuccessful, reset])

    const submitContactForm = async(data) => {
        console.log("Logging data", data);
        try{
            setLoading(true);
            // const response = await apiConnector("POST", contactusEndpoint.CONTACT_US_API, data)
            const response = {status : "OK"}
            console.log("Response=>", response);
            setLoading(false);
        }catch(error){
            console.log("Error: ", error.message);
            setLoading(false);
        }
    }

    const phoneNumberRegistration = register("phoneNo", {
        required: {value: true, message: "Please enter phone number"},
        maxLength: {value: 10, message: "Invalid phone number"},
        minLength: {value: 8, message: "Invalid phone number"}
    });

    return (
        <form onSubmit={handleSubmit(submitContactForm)} className='w-full'>
            <div className='flex flex-col gap-6'>
                <div className='flex flex-col gap-5 sm:flex-row'>
                    {/* Firstname */}
                    <div className='flex w-full flex-col gap-2'>
                        <label htmlFor='firstname' className='text-sm font-medium text-richblack-5'>First Name</label>
                        <input 
                            type="text" 
                            name="firstname" 
                            id="firstname" 
                            placeholder='Enter first name'
                            className='w-full rounded-lg border border-richblack-600 bg-richblack-900 px-4 py-3 text-richblack-5 placeholder:text-richblack-400 transition-colors focus:border-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-50'
                            {...register("firstname", {required:true})}
                        />
                        {
                            errors.firstname && (
                                <span className='text-sm text-pink-200'>
                                    Please enter your name
                                </span>
                            )
                        }
                    </div>

                    {/* Lastname */}
                    <div className='flex w-full flex-col gap-2'>
                        <label htmlFor='lastname' className='text-sm font-medium text-richblack-5'>Last Name</label>
                        <input 
                            type="text" 
                            name="lastname" 
                            id="lastname" 
                            placeholder='Enter last name'
                            className='w-full rounded-lg border border-richblack-600 bg-richblack-900 px-4 py-3 text-richblack-5 placeholder:text-richblack-400 transition-colors focus:border-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-50'
                            {...register("lastname")}
                        />
                    </div>
                </div>
                {/* Email  */}
                <div className='flex flex-col gap-2'>
                    <label htmlFor='email' className='text-sm font-medium text-richblack-5'>Email address</label>
                    <input 
                        type="email"
                        name="email"
                        id="email"
                        placeholder='Enter email address'
                        className='w-full rounded-lg border border-richblack-600 bg-richblack-900 px-4 py-3 text-richblack-5 placeholder:text-richblack-400 transition-colors focus:border-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-50'
                        {...register("email", {required:true})}
                    />
                    {
                        errors.email && (
                            <span className='text-sm text-pink-200'>
                                Please enter your email address
                            </span>
                        )
                    }
                </div>
                {/* Phone Number */}
                <div className='flex flex-col gap-2'>
                    <label htmlFor='phonenumber' className='text-sm font-medium text-richblack-5'>Phone Number</label>
                    <div className='flex flex-col gap-3 sm:flex-row'>
                        {/* Dropdown */}
                        <div className='w-full sm:w-1/3'>
                            <select
                                name='dropdown'
                                id='dropdown'
                                className='w-full rounded-lg border border-richblack-600 bg-richblack-900 px-4 py-3 text-richblack-5 transition-colors focus:border-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-50'
                                {...register("countrycode", {required : true})}
                            >
                                {
                                    CountryCode.map((element, index) => {
                                        return (
                                            <option key={index} value={element.code}>
                                                {element.code} - {element.country}
                                            </option>
                                        )
                                    })
                                }
                            </select>
                        </div>
                        {/* Phone Number */}
                        <div className='w-full flex-1'>
                            <input 
                                type='tel'
                                name='phonenumber'
                                inputMode='numeric'
                                id='phonenumber'
                                placeholder='12345 67890'
                                className='w-full rounded-lg border border-richblack-600 bg-richblack-900 px-4 py-3 text-richblack-5 placeholder:text-richblack-400 transition-colors focus:border-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-50'
                                {...phoneNumberRegistration}
                                onChange={(event) => {
                                    event.currentTarget.value = event.currentTarget.value.replace(/\D/g, "");
                                    phoneNumberRegistration.onChange(event);
                                }}
                            />
                        </div>
                    </div>
                    {errors.phoneNo && (
                        <span className='text-sm text-pink-200'>
                            {errors.phoneNo.message}
                        </span>
                    )}
                </div>
                {/* message  */}
                <div className='flex flex-col gap-2'>
                    <label htmlFor='message' className='text-sm font-medium text-richblack-5'>Message</label>
                    <textarea
                        name='message'
                        id='message'
                        cols={30}
                        rows={7}
                        placeholder='Enter your message here'
                        className='w-full resize-y rounded-lg border border-richblack-600 bg-richblack-900 px-4 py-3 text-richblack-5 placeholder:text-richblack-400 transition-colors focus:border-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-50'
                        {...register("message", {required : true})}
                    />
                    {
                        errors.message && (
                            <span className='text-sm text-pink-200'>
                                Please enter your message
                            </span>
                        )
                    }
                </div>
                <button 
                    type='submit'
                    className='w-full rounded-lg bg-yellow-50 px-6 py-3 text-center text-base font-semibold text-richblack-900 transition-colors hover:bg-yellow-25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-50'
                >
                    Send Message
                </button>
            </div>
        </form>
    )
}

export default ContactUsForm