import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import coursesData from "../../data/courseCard";
import { FaRegClock } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import { IoPersonSharp } from "react-icons/io5";
import { FaVideo } from "react-icons/fa6";

const ArtificalSection = () => {
  return (
    <div className="section ml-8 mt-9 p-4">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={4} 
        breakpoints={{
          320: { slidesPerView: 1 },  
          640: { slidesPerView: 2 },   
          1024: { slidesPerView: 3 },  
          1280: { slidesPerView: 4 },  
        }}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        pagination={{
          el: ".custom-pagination",
          clickable: true,
        }}
        className="pb-10"
      >
        {coursesData.map((course) => (
          <SwiperSlide key={course.id}>
            <div className="border border-[#704ca4] rounded-2xl p-5 flex flex-col w-72 h-48 shadow">
              <h3 className="font-bold text-lg text-gray-900">
                {course.title}
              </h3>

              <div className="mt-2 space-y-2 text-gray-500 text-sm font-semibold flex-1">
                <div className="flex items-center gap-2">
                  <FaCalendarAlt /> {course.date}
                </div>
                <div className="flex items-center gap-2">
                  <FaRegClock /> {course.time}
                </div>

                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <IoPersonSharp /> {course.faculty}
                  </span>
                  <button className="bg-[#704ca4] flex items-center gap-2 text-white font-medium px-3 py-1.5 rounded-full shadow-sm hover:bg-[#704ca4] transition">
                    <FaVideo /> Join
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="flex mt-5">
        <div className="flex items-center mx-auto gap-2">
          <button className="custom-prev cursor-pointer text-gray-800 hover:text-[#704ca4]">
            <FiChevronLeft size={24} />
          </button>
          <div className="custom-pagination flex gap-2"></div>
          <button className="custom-next cursor-pointer text-gray-800 hover:text-[#704ca4]">
            <FiChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArtificalSection;
