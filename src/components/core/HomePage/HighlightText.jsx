import React from 'react'

export const HighlightText = ({text}) => {
  return (
    <span
      className='bg-clip-text font-bold text-transparent'
      style={{
        backgroundImage: "linear-gradient(118.19deg, #1FA2FF -3.62%, #12D8FA 50.44%, #A6FFCB 104.51%)"
      }}
    >
        {" "}
        {text}
    </span>
  )
}
