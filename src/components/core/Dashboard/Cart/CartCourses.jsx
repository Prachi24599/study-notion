import React from "react"
import { useSelector } from "react-redux"
import { IoStarOutline } from "react-icons/io5";
import { MdDelete } from "react-icons/md";
import ReactStars from "react-rating-stars-component"

const CartCourses = () => {
    const { cart } = useSelector((state) => state.auth);

    return (
        <div className="space-y-4">
            {cart.map((course, index) => (
                <article
                    key={course?._id ?? index}
                    className="flex flex-col gap-5 rounded-xl border border-richblack-700 bg-richblack-800 p-4 shadow-lg shadow-black/10 sm:flex-row sm:items-center sm:p-5"
                >
                    <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row sm:items-center">
                        <img
                            src={course?.thumbnail}
                            alt={`${course?.courseName ?? "Course"} thumbnail`}
                            className="aspect-video w-full rounded-lg border border-richblack-700 object-cover sm:w-44"
                        />
                        <div className="min-w-0">
                            <h3 className="truncate text-lg font-semibold text-richblack-5">
                                {course?.courseName}
                            </h3>
                            <p className="mt-1 text-sm text-richblack-300">
                                {course?.category?.name}
                            </p>
                            <div className="mt-3 flex flex-wrap items-center gap-2">
                                <span className="font-semibold text-yellow-50">4.8</span>
                                <ReactStars
                                    count={5}
                                    size={20}
                                    edit={false}
                                    activeColor="#FFD60A"
                                    color="#585D69"
                                    emptyIcon={<IoStarOutline />}
                                    fullIcon={<IoStarOutline />}
                                />
                                <span className="text-sm text-richblack-300">
                                    {course?.ratingAndReviews?.length ?? 0} ratings
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-richblack-700 pt-4 sm:min-w-36 sm:flex-col sm:items-end sm:justify-center sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                        <button
                            type="button"
                            aria-label={`Remove ${course?.courseName ?? "course"} from cart`}
                            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-pink-200 transition-colors hover:bg-pink-900/40 hover:text-pink-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-200"
                            // onClick={dispatch(removeFromCart(course._id))}
                        >
                            <MdDelete aria-hidden="true" className="text-lg" />
                            Remove
                        </button>
                        <p className="text-xl font-bold text-richblack-5">
                            Rs {course?.price}
                        </p>
                    </div>
                </article>
            ))}
        </div>
    )
}

export default CartCourses;