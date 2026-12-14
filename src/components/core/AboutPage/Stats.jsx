
const statsData = [
    {count : "5K", label : "Active Students"},
    {count : "10+", label : "Mentors"},
    {count : "200+", label : "Courses"},
    {count : "50+", label : "Awards"}
]

const Stats = () => {
  return (
    <section className='mx-auto w-11/12 max-w-6xl py-10 sm:py-14'>
        <div className='grid w-full grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6'>
            {
                statsData.map((data, index) => {
                    return(
                        <div key={index} className='rounded-xl border border-richblack-700 bg-richblack-800/60 p-5 text-center sm:p-7'>
                            <h1 className='text-3xl font-bold text-yellow-50 sm:text-4xl'>
                                {data.count}
                            </h1>
                            <h2 className='mt-2 text-sm text-richblack-300 sm:text-base'>
                                {data.label}
                            </h2>
                        </div>
                    )
                })
            }   
        </div>
    </section>
  )
}

export default Stats;