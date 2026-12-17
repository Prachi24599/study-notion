import React from "react"
import { FiBookOpen, FiShoppingCart } from "react-icons/fi"
import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import RenderCartCourses from "./CartCourses"
import RenderTotalAmount from "./TotalAmount"

function Cart() {
  const { total, totalItems } = useSelector((state) => state.auth)
  const itemCount = totalItems ?? 0

  return (
    <main className="mx-auto w-11/12 max-w-maxContent flex-1 py-10 text-richblack-5 sm:py-14">
      <header className="mb-8 border-b border-richblack-700 pb-6">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-yellow-50">
          Your learning
        </p>
        <h1 className="text-3xl font-semibold sm:text-4xl">Shopping Cart</h1>
        <p className="mt-3 text-richblack-300">
          {itemCount} {itemCount === 1 ? "course" : "courses"} in your cart
        </p>
      </header>

      {total > 0 ? (
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section className="min-w-0">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Courses in your cart</h2>
              <span className="text-sm text-richblack-300">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </span>
            </div>
            <RenderCartCourses />
          </section>
          <aside className="lg:sticky lg:top-6">
            <RenderTotalAmount />
          </aside>
        </div>
      ) : (
        <section className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-richblack-600 bg-richblack-800/70 px-6 py-12 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-richblack-700 text-yellow-50">
            <FiShoppingCart aria-hidden="true" className="text-3xl" />
          </div>
          <h2 className="text-2xl font-semibold">Your cart is empty</h2>
          <p className="mt-2 max-w-md text-richblack-300">
            Explore courses and add the ones you&apos;d like to learn to your cart.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-yellow-50 px-5 py-3 font-semibold text-richblack-900 transition-colors hover:bg-yellow-25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-50"
          >
            <FiBookOpen aria-hidden="true" />
            Browse courses
          </Link>
        </section>
      )}
    </main>
  )
}

export default Cart;