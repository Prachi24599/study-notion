import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux';
import { editCourseDetails, fetchCourseCategories } from '../../../../../services/operations/courseDetailsAPI';
import { setCourse } from '../../../../../slices/courseSlice';
import { HiOutlineCurrencyRupee } from "react-icons/hi2";
import RequirementField from './RequirementField';
import IconBtn from '../../../../common/IconBtn';
import toast from 'react-hot-toast';

const CourseInformationForm = () => {
    const {
        register,
        handleSubmit,
        setValue,
        getValue,
        formState: { errors }
    } = useForm();

    const dispatch = useDispatch();
    const {course, editCourse} = useSelector((state) => state.course);
    const {token} = useSelector((state) => state.auth);
    const [loading, setLoading] = useState(false);
    const [courseCategories, setCourseCategories] = useState([]);

    useEffect(() => {
        const getCategories = async() => {
            setLoading(true);
            const categories = await fetchCourseCategories();
            if(categories.length > 0) {
                setCourseCategories(categories);
            }
            setLoading(false);     
        }

        if(editCourse){
            setValue("courseTitle", course.courseName);
            setValue("courseShortDesc", course.courseDescription);
            setValue("coursePrice", course.Price);
            setValue("courseTags", course.Tag);
            setValue("courseBenefits", course.whatYouWillLearn);
            setValue("courseCategoory", course.category);
            setValue("courseRequirement", course.instructions);
            setValue("courseImage", course.thumbnail);
        }   

        getCategories();
    }, [course, editCourse, setValue])

    //handle next button click
    const onSubmit = async(data) => {
        if(editCourse){
            const currentValues = getValue();
            const formData = new FormData();
            formData.append("courseId", course._id);

            if(currentValues.courseTitle !== course.courseName){
                formData.append("courseName", data.courseTitle);
            }

            if(currentValues.courseShortDesc !== course.courseDescription){
                formData.append("courseDescription", data.courseShortDesc);
            }

            if(currentValues.coursePrice !== course.price){
                formData.append("price", data.coursePrice);
            }

            if(currentValues.courseBenefits !== course.whatYouWillLearn){
                formData.append("whatYouWillLearn", data.courseBenefits);
            }

            if(currentValues.courseCategory._id !== course.category._id){
                formData.append("category", data.courseCategory);
            }

            if(currentValues.courseRequirement.toString() !== course.instructions.toString()){
                formData.append("instructions", JSON.stringify(data.courseRequirement));
            }

           //Need to add same for tags and image

           setLoading(true);
           const result = await editCourseDetails(formData, token);
           setLoading(false);
           if(result) {
            dispatch(setCourse(result));
           }
        }else {
            toast.error("No changed made to the form")
        }
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className='space-y-7 rounded-xl border border-richblack-700 bg-richblack-800 p-5 shadow-lg shadow-black/10 sm:p-7'
        >
            <div className="border-b border-richblack-700 pb-5">
                <h2 className="text-xl font-semibold text-richblack-5">Course Information</h2>
                <p className="mt-1 text-sm leading-6 text-richblack-300">
                    Add the key details that help learners understand what your course offers.
                </p>
            </div>
            <div>
                <label htmlFor='courseTitle' className="mb-2 block text-sm font-medium text-richblack-50">
                    Course Title <sup className="text-pink-200">*</sup>
                </label>
                <input
                    id='courseTitle'
                    placeholder='Enter Course Title'
                    {...register("courseTitle", {required: true})}
                    className='w-full rounded-lg border border-richblack-600 bg-richblack-900 px-4 py-3 text-richblack-5 placeholder:text-richblack-400 transition-colors focus:border-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-50'
                />
                {
                    errors.courseTitle && (
                        <span className="mt-2 block text-sm text-pink-200">Course Title is required</span>
                    )
                }
            </div>

            <div>
                <label htmlFor='courseShortDesc' className="mb-2 block text-sm font-medium text-richblack-50">
                    Course Short Description <sup className="text-pink-200">*</sup>
                </label>
                <textarea 
                    id='courseShortDesc'
                    placeholder='Enter Description'
                    {...register("courseShortDesc", {required:true})}
                    className='min-h-[140px] w-full resize-y rounded-lg border border-richblack-600 bg-richblack-900 px-4 py-3 text-richblack-5 placeholder:text-richblack-400 transition-colors focus:border-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-50'
                />
                {
                    errors.courseShortDesc && (
                        <span className="mt-2 block text-sm text-pink-200">Course Title is required</span>
                    )
                }
            </div>

            <div>
                <label htmlFor='coursePrice' className="mb-2 block text-sm font-medium text-richblack-50">
                    Course Price <sup className="text-pink-200">*</sup>
                </label>
                <div className="relative">
                    <HiOutlineCurrencyRupee aria-hidden="true" className='pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xl text-richblack-300'/>
                    <input
                        id='coursePrice'
                        placeholder='Enter Course Price'
                        {...register("coursePrice", {required: true, valueAsNumber : true})}
                        className='w-full rounded-lg border border-richblack-600 bg-richblack-900 py-3 pl-11 pr-4 text-richblack-5 placeholder:text-richblack-400 transition-colors focus:border-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-50'
                    />
                </div>
                {
                    errors.courseTitle && (
                        <span className="mt-2 block text-sm text-pink-200">Course Price is required</span>
                    )
                }
            </div>

            <div>
                <label htmlFor='courseCategory' className="mb-2 block text-sm font-medium text-richblack-50">
                    Course Category <sup className="text-pink-200">*</sup>
                </label>
                <select
                    id="courseCategory"
                    defaultValue=""
                    {...register("courseCategory", {required : true})}
                    className="w-full rounded-lg border border-richblack-600 bg-richblack-900 px-4 py-3 text-richblack-5 transition-colors focus:border-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-50"
                >
                    <option value="" disabled className="bg-richblack-800">Choose a Category</option>
                    {
                        !loading && courseCategories.map((category, index) => (
                            <option key={index} value={category?._id} className="bg-richblack-800">
                                {category?.name}
                            </option>
                        ))
                    }
                </select>
                {
                    errors.courseCategory && (
                        <span className="mt-2 block text-sm text-pink-200">Course Category is Required!</span>
                    )
                }
            </div>
            {/**Create a custom componenet for handling tags input */}
            {/* <ChipInput /
                label="Tags"
                name="courseTags"
                placeholder="Enter tags and press enter"
                register={register}
                errors={errors}
                setValue={setValue}
                getValue={getValue}
            > */}

            {/* Create a component for uploading and showing preview of media */}
            {/* <Upload 
                name={}
                label=
                register={register}
                errors={errors}
                setValue={setValue}
            /> */}

            {/* Benefits of the course */}
            <div>
                <label htmlFor='courseBenefits' className="mb-2 block text-sm font-medium text-richblack-50">
                    Benefits of the course <sup className="text-pink-200">*</sup>
                </label>
                <textarea 
                    id='courseBenefits'
                    placeholder='Enter benefits of the course'
                    {...register("courseBenefits", {register : true})}
                    className='min-h-[130px] w-full resize-y rounded-lg border border-richblack-600 bg-richblack-900 px-4 py-3 text-richblack-5 placeholder:text-richblack-400 transition-colors focus:border-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-50'
                />
                {
                    errors.courseBenefits && (
                        <span className="mt-2 block text-sm text-pink-200">
                            Benefits of the course are required**
                        </span>
                    )
                }
            </div>

            <RequirementField 
                name="courseRequirements"
                label="Requirements/Instructions"
                register={register}
                errors={errors}
                setValue={setValue}
                getValue={getValue}
            />
            <div className="flex flex-wrap justify-end gap-3 border-t border-richblack-700 pt-5">
                {
                    editCourse && (
                        <button 
                            // onClick={() => dispatch(setStep(2))}    
                            className='rounded-lg border border-richblack-600 px-4 py-2.5 text-sm font-semibold text-richblack-100 transition-colors hover:border-richblack-400 hover:bg-richblack-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-50'
                        >
                            Continue without saving
                        </button>
                    )
                }
                <IconBtn 
                    text={!editCourse ? "Next" : "Save Changes"}
                    customClasses="ml-auto justify-center rounded-lg px-6 py-3 transition-colors hover:bg-yellow-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-50 disabled:cursor-not-allowed disabled:opacity-60"
                />
            </div>
        </form>
    )
}

export default CourseInformationForm;