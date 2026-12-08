import React from "react";
import { FaSitemap, FaUserFriends } from "react-icons/fa";

const CourseCard = ({ cardData, currentCard, setCurrentCard }) => {
  const isActiveCard = currentCard === cardData.heading;

  return (
    <button
      type="button"
      aria-pressed={isActiveCard}
      onClick={() => setCurrentCard(cardData.heading)}
      className={`flex min-h-[360px] flex-1 basis-[calc(33.333%-1rem)] flex-col px-8 pb-6 pt-8 text-left transition-colors duration-200 max-[900px]:basis-[calc(50%-0.75rem)] max-[600px]:basis-full ${
        isActiveCard
          ? "bg-white text-richblack-800 shadow-[12px_12px_0_0_#FFD60A]"
          : "bg-richblack-800 text-richblack-25"
      }`}
    >
      <div className="flex-1">
        <h3 className="text-3xl font-semibold">{cardData.heading}</h3>
        <p
          className={`mt-4 text-xl leading-8 ${
            isActiveCard ? "text-richblack-500" : "text-richblack-400"
          }`}
        >
          {cardData.description}
        </p>
      </div>

      <div
        className={`flex items-center justify-between border-t border-dashed pt-5 text-lg ${
          isActiveCard
            ? "border-richblack-50 text-blue-600"
            : "border-richblack-600 text-richblack-400"
        }`}
      >
        <span className="flex items-center gap-3">
          <FaUserFriends aria-hidden="true" className="text-xl" />
          {cardData.level}
        </span>
        <span className="flex items-center gap-3">
          <FaSitemap aria-hidden="true" className="text-xl" />
          {cardData.lessionNumber} Lessons
        </span>
      </div>
    </button>
  );
};

export default CourseCard;