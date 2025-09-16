import React, { useState } from "react";
import { IoChevronDown } from "react-icons/io5";
import { MdChevronRight } from "react-icons/md";
import book from "../../assets/courseDetail/book.png";
import video from "../../assets/courseDetail/video.png";
import { TiTick } from "react-icons/ti";
import { store } from "../../store/store";
import { UiSliceActions } from "../../store/ui/UiSlice";

const Accordion = ({ module, isActive, onClick, topicId, setTopicId }) => {
  return (
    <div>
      <div className="flex xl:flex-wrap flex-col gap-y-3 px-0 py-1 border-b border-b-gray-400 text-md font-semibold">
        <div
          className="text-md text-gray-800 mt-2 cursor-pointer"
          onClick={() => {
            onClick();
            store.dispatch(UiSliceActions.setSelectedVideoURL(null));
          }}
        >
          <div className="flex justify-between items-center font-bold mb-2">
            <span> Module {module.subjectUnitId }:{' '+ module.name}</span>
            <span>
              {isActive ? (
                <IoChevronDown size={14} />
              ) : (
                <MdChevronRight size={20} />
              )}
            </span>
          </div>
          <div className="text-sm text-gray-500">
            1hr 24min | 2/{module.topicCount} Lectures
          </div>
        </div>

        {isActive && (
          <div className="mb-3">
            {module?.topics?.map((courseContent) => {
              const isActiveTopicId = topicId === courseContent.topicId;
              return (
                <div
                  key={courseContent.topicId}
                  className={`flex justify-center font-semibold w-full items-center gap-4 my-2 p-4 ${
                    isActiveTopicId ? "bg-[#9471F233] text-[#6750A4]" : ""
                  }`}
                  onClick={() => {
                    // setActiveTitle(courseContent.name);
                    setTopicId(courseContent.topicId);
                    store.dispatch(UiSliceActions.setSelectedVideoURL(null));
                  }}
                >
                  <div
                    className={`w-5 h-5 border border-gray-300 bg-[#6750A4] rounded-full flex items-center justify-center cursor-pointer`}
                  >
                    {<TiTick color="white" />}
                  </div>

                  {/* <div
                    className={`w-5 h-5 border border-gray-300 ${
                      courseContent.completed ? "bg-[#6750A4]" : "bg-white"
                    } rounded-full flex items-center justify-center cursor-pointer`}
                  >
                    {courseContent.completed && <TiTick color="white" />}
                  </div> */}

                  <span className="text-sm w-[80%]">{courseContent.name}</span>

                  <span className="relative group">
                    <img
                      src={book}
                      className="w-[32px] h-[24px] cursor-pointer"
                    />
                    <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition bg-black text-white text-xs rounded py-1 px-2 whitespace-nowrap z-10">
                      Take a test
                    </div>
                  </span>

                  <span
                    className="relative group"
                    onClick={(e) => {
                      e.stopPropagation();
                      store.dispatch(
                        UiSliceActions.setSelectedVideoURL(
                          "https://www.youtube.com/embed/55NvZjUZIO8"
                        )
                      );
                    }}
                  >
                    <img
                      src={video}
                      className="cursor-pointer w-[32px] h-[24px]"
                    />
                    <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition bg-black text-white text-xs rounded py-1 px-2 whitespace-nowrap z-10">
                      Play video
                    </div>
                  </span>

                  {/* <div className="ml-auto flex gap-2 text-purple-500 text-sm">
                    {courseContent.book && (
                      <span className="relative group">
                        <img
                          src={book}
                          className="w-[24px] h-[24px] cursor-pointer"
                        />
                        <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition bg-black text-white text-xs rounded py-1 px-2 whitespace-nowrap z-10">
                          Take a test
                        </div>
                      </span>
                    )}
                    {courseContent.video && (
                      <span
                        className="relative group"
                        onClick={(e) => {
                          e.stopPropagation();
                          store.dispatch(
                            UiSliceActions.setSelectedVideoURL(courseContent.url)
                          );
                        }}
                      >
                        <img
                          src={video}
                          className="cursor-pointer w-[24px] h-[24px]"
                        />
                        <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition bg-black text-white text-xs rounded py-1 px-2 whitespace-nowrap z-10">
                          Play video
                        </div>
                      </span>
                    )}
                  </div> */}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Accordion;
