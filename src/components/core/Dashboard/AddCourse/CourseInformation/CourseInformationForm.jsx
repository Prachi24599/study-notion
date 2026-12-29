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
    const [step, setStep] = useState(1); //confirm it

    useEffect(() => {
        const getCategories = async() => {
            setLoading();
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
    }, [])

    const isFormUpdated = () => {
        const currentValues = getValue();
        if(currentValues.courseTitle !== course.courseName || 
            currentValues.courseShortDesc !== course.courseDescription ||
            currentValues.coursePrice !== course.Price || 
            // currentValues.courseTags.toString() !== course.tag.toString() ||
            currentValues.courseBenefits !== course.whatYouWillLearn ||
            currentValues.courseCategory._id !== course.category._id ||
            // currentValues.courseImage !== course.thumbnail ||
            currentValues.courseRequirement.toString() !== course.instructions.toString()
        )
            return true;
        else
            return false;
    }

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
            setStep(2);
            dispatch(setCourse(result));
           }
        }else {
            toast.error("No changed made to the form")
        }
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className='rounded-md border-richblack-700 bg-richblack-800 p-6 space-y-8'
        >
            <div>
                <label htmlFor='courseTitle'>Course Title <sup>*</sup></label>
                <input
                    id='courseTitle'
                    placeholder='Enter Course Title'
                    {...register("courseTitle", {required: true})}
                    className='w-full'
                />
                {
                    errors.courseTitle && (
                        <span>Course Title is required</span>
                    )
                }
            </div>

            <div>
                <label htmlFor='courseShortDesc'>Course Short Description<sup>*</sup></label>
                <textarea 
                    id='courseShortDesc'
                    placeholder='Enter Description'
                    {...register("courseShortDesc", {required:true})}
                    className='min-h-[140px] w-full'
                />
                {
                    errors.courseShortDesc && (
                        <span>Course Title is required</span>
                    )
                }
            </div>

            <div className='relative'>
                <label htmlFor='coursePrice'>Course Price <sup>*</sup></label>
                <input
                    id='coursePrice'
                    placeholder='Enter Course Price'
                    {...register("coursePrice", {required: true, valueAsNumber : true})}
                    className='w-full'
                />
                <HiOutlineCurrencyRupee className='absolute top-1/2 text-richblack-400'/>
                {
                    errors.courseTitle && (
                        <span>Course Price is required</span>
                    )
                }
            </div>

            <div>
                <label htmlFor='courseCategory'>Course Category<sup>*</sup></label>
                <select
                    id="courseCategory"
                    defaultValue=""
                    {...register("courseCategory", {required : true})}
                >
                    <option value="" disabled>Choose a Category</option>
                    {
                        !loading && courseCategories.map((category, index) => (
                            <option key={index} value={category?._id}>
                                {category?.name}
                            </option>
                        ))
                    }
                </select>
                {
                    errors.courseCategory && (
                        <span>Course Category is Required!</span>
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
                <label htmlFor='courseBenefits'>Benefits of the course<sup>*</sup></label>
                <textarea 
                    id='courseBenefits'
                    placeholder='Enter benefits of the course'
                    {...register("courseBenefits", {register : true})}
                    className='min-h-[130px w-full'
                />
                {
                    errors.courseBenefits && (
                        <span>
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
            <div>
                {
                    editCourse && (
                        <button 
                            // onClick={() => dispatch(setStep(2))}    
                            className='flex items-center gap-x-2 bg-richblack-300'                    
                        >
                            Continue without saving
                        </button>
                    )
                }
                <IconBtn 
                    text={!editCourse ? "Next" : "Save Changes"}
                />
            </div>
        </form>
    )
}

export default CourseInformationForm;