import { HighlightText } from "../HomePage/HighlightText"

const Quote = () => {
  return (
    <div className="text-white"> 
      <div>
        We are passionate about revolutionizing the way we learn. Our innovative platform
        <HighlightText text={"combines technology, "} />

        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(117.83deg, #FF512F -4.8%, #F09819 107.46%)",
          }}
        >
          expertise, {" "}
        </span>
         and community to create an 
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage : 
              "linear-gradient(118.41deg, #E65C00 -6.05%, #F9D423 106.11%)"
          }}
        >
          {" "}
          unparalleled educational experience.
        </span>
      </div>
    </div>
  )
}

export default Quote

