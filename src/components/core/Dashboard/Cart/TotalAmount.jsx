import React from 'react'
import { useSelector } from 'react-redux'
import IconBtn from '../../../common/IconBtn'

const TotalAmount = () => {
    const {total} = useSelector((state) => state.cart);
    const cart = useSelector((state) => state.auth.cart) ?? [];

    const handleBuyCourse = () => {
        const courses = cart.map((course) => course._id);
        console.log("Bought these courses:", courses);
        //TODO : Api integrate - Payment gateway
    }

    return (
    <div className="rounded-xl border border-richblack-700 bg-richblack-800 p-5 shadow-lg shadow-black/10 sm:p-6">
        <h2 className="text-xl font-semibold text-richblack-5">Order Summary</h2>
        <div className="mt-5 flex items-center justify-between border-t border-richblack-700 pt-4 text-richblack-200">
            <p>Total</p>
            <p className="text-2xl font-bold text-yellow-50">Rs {total}</p>
        </div>
        <IconBtn 
            text="Buy Now"
            onclick={handleBuyCourse}
            customClasses="mt-5 w-full justify-center py-3 transition-colors hover:bg-yellow-25"
        />
        <p className="mt-3 text-center text-xs text-richblack-400">
            Secure checkout
        </p>
    </div>
    )
}

export default TotalAmount;