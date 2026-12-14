import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { contactusEndpoint } from '../../services/apis';
import { apiConnector } from '../../services/apiconnector';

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

    return (
        <form onSubmit={handleSubmit(submitContactForm)}> 
            <div className='flex flex-col gap-8'>
                <div className='flex gap-5'>
                    {/* Firstname */}
                    <div className='flex flex-col'>
                        <label htmlFor='firstname'>First Name</label>
                        <input 
                            type="text" 
                            name="firstname" 
                            id="firstname" 
                            placeholder='Enter first name'
                            {...register("firstname", {required:true})}
                        />
                        {
                            errors.firstname && (
                                <span>
                                    Please enter your name
                                </span>
                            )
                        }
                    </div>

                    {/* Lastname */}
                    <div className='flex flex-col'>
                        <label htmlFor='lastname'>Last Name</label>
                        <input 
                            type="text" 
                            name="lastname" 
                            id="lastname" 
                            placeholder='Enter last name'
                            {...register("lastname")}
                        />
                    </div>
                </div>
                {/* Email  */}
                <div className='flex flex-col'>
                    <label htmlFor='email'>Email address</label>
                    <input 
                        type="email"
                        name="email"
                        id="email"
                        placeholder='Enter email address'
                        {...register("email", {required:true})}
                    />
                    {
                        errors.email && (
                            <span>
                                Please enter your email address
                            </span>
                        )
                    }
                </div>
                {/* message  */}
                <div className='flex flex-col'>
                    <label htmlFor='message'>Message</label>
                    <textarea
                        name='message'
                        id='message'
                        cols={30}
                        rows={7}
                        placeholder='Enter your message here'
                        {...register("message", {required : true})}
                    />
                    {
                        errors.message && (
                            <span>
                                Please enter your message
                            </span>
                        )
                    }
                </div>
                <button 
                    type='submit'
                    className='rounded-md bg-yellow-50 text-center px-6 text-[16px] text-black p-2'
                >
                    Send Message
                </button>
            </div>
        </form>
    )
}

export default ContactUsForm