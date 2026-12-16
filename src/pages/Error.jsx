import { Link } from "react-router-dom";
import { FiArrowRight, FiHome } from "react-icons/fi";

const Error = () => {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-20 text-center text-richblack-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="relative mx-auto flex max-w-2xl flex-col items-center">
        <div className="relative mb-2">
          <span
            aria-hidden="true"
            className="select-none text-[9rem] font-black leading-none tracking-tighter text-richblack-800 sm:text-[13rem]"
          >
            404
          </span>
          <span className="absolute inset-0 flex items-center justify-center text-[9rem] font-black leading-none tracking-tighter text-yellow-50 sm:text-[13rem]">
            404
          </span>
        </div>

        <p className="mb-4 rounded-full border border-richblack-700 bg-richblack-800/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-50">
          Page not found
        </p>
        <h1 className="text-3xl font-semibold sm:text-4xl">
          Looks like you&apos;re lost in the learning path.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-7 text-richblack-200">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          Let&apos;s get you back to somewhere useful.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-yellow-50 px-6 py-3 font-semibold text-richblack-900 transition-colors hover:bg-yellow-25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-50"
        >
          <FiHome aria-hidden="true" />
          Back to home
          <FiArrowRight aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
};

export default Error;
