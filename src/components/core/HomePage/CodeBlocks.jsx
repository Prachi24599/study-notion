import React from 'react';
import { Button } from './Button';
import { FiArrowRight } from "react-icons/fi";
import { TypeAnimation } from 'react-type-animation';

const CodeBlocks = ({position, heading, subheading, ctabtn1, ctabtn2, codeblock, backgroundGradient, codeColor}) => {
  return (
    <div className={`mx-auto my-12 flex w-full flex-col ${position} items-center justify-between gap-8 lg:my-20 lg:gap-16`}>
        {/**Section 1 */}
        <div className='flex w-full min-w-0 flex-col gap-6 lg:w-1/2 lg:gap-8'>
            {heading}
            <div className='text-richblack-300 font-bold'>
                {subheading}
            </div>
            <div className='mt-4 flex flex-wrap gap-4 lg:mt-7 lg:gap-7'>
                <Button active={ctabtn1.active} linkto={ctabtn1.linkto}>
                    <div className='flex gap-2 items-center'>
                        {ctabtn1.btnText}
                        <FiArrowRight/>
                    </div>
                </Button>

                <Button active={ctabtn2.active} linkto={ctabtn2.linkto}>
                        {ctabtn2.btnText}
                </Button>
            </div>
        </div>

         {/**Section 2 */}
        <div className='relative flex h-fit w-full min-w-0 flex-row rounded-xl border border-richblack-700 bg-gradient-to-br from-richblack-700/70 via-richblack-800 to-richblack-900 px-4 py-5 text-[15px] shadow-[0_20px_60px_rgba(17,138,178,0.18)] lg:w-1/2 lg:px-6 lg:py-6'>
            <div className='flex w-[10%] flex-col text-center font-inter font-bold text-richblack-400'>
                <p>1</p>
                <p>2</p>
                <p>3</p>
                <p>4</p>
                <p>5</p>
                <p>6</p>
                <p>7</p>
                <p>8</p>
                <p>9</p>
                <p>10</p>
                <p>11</p>
                <p>12</p>
                <p>13</p>
                <p>14</p>
            </div>

            <div className={`flex w-[90%] min-w-0 flex-col gap-2 break-words pr-2 font-mono font-bold ${codeColor}`}>
                <TypeAnimation
                    sequence={[codeblock, 5000, ""]}
                    repeat={Infinity}
                    cursor={true}
                    omitDeletionAnimation={true}
                    style={{
                        whiteSpace : "pre-line",
                        display:"block"
                    }}
                />
            </div>
        </div>
    </div>
  )
}

export default CodeBlocks;