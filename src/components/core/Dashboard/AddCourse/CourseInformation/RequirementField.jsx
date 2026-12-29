import React, { useEffect, useState } from 'react'

const RequirementField = ({name, label, register, errors, setValue, getValue}) => {
    const [requirement, setRequirement] = useState("");
    const [requirementList, setRequirementList] = useState([]);

    const handleAddRequirement = () => {
        if(requirement){
            setRequirementList([...requirementList, requirement]);
            setRequirement("");
        }
    }

    const handleRemoveRequirement = (index) => {
        const updateRequirementList = [...requirementList];
        updateRequirementList.splice(index, 1);
        setRequirementList(updateRequirementList);
    }

    useEffect(() => {
        register(name, {
            required : true,
            validate : (value) => value.length > 0
        })
    }, [name, register])

    useEffect(() => {
        setValue(name, requirementList);
    }, [name, requirementList, setValue])

    return (
        <div>
            <label htmlFor={name} className="mb-2 block text-sm font-medium text-richblack-50">
                {label} <sup className="text-pink-200">*</sup>
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
                <input 
                    type='text'
                    id={name}
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    placeholder="Add a requirement and press Add"
                    className='min-w-0 flex-1 rounded-lg border border-richblack-600 bg-richblack-900 px-4 py-3 text-richblack-5 placeholder:text-richblack-400 transition-colors focus:border-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-50'
                />
                <button
                    type='button'
                    onClick={handleAddRequirement}
                    className='rounded-lg border border-yellow-50/60 px-5 py-3 text-sm font-semibold text-yellow-50 transition-colors hover:bg-yellow-50/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-50'
                >
                    Add
                </button>
            </div>
            {
                requirementList.length > 0 && (
                    <ul>
                        {
                            requirementList.map((requirement, index) => (
                                <li key={index} className='flex items-center text-richblack-5'>
                                    <span className="min-w-0 flex-1 break-words">{requirement}</span>
                                    <button
                                        type='button'
                                        onClick={() => handleRemoveRequirement(index)}
                                        aria-label={`Remove ${requirement}`}
                                        className='rounded px-2 py-1 text-xs font-medium text-richblack-300 transition-colors hover:bg-pink-200/10 hover:text-pink-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-50'
                                    >clear</button>
                                </li>
                            ))
                        }
                    </ul>
                )
            }
            {
                errors[name] && (
                    <span className="mt-2 block text-sm text-pink-200">
                        {label} is required
                    </span>
                )
            }
        </div> 
    )
}

export default RequirementField