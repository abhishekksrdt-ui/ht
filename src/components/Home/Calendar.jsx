import React, { useState } from "react";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showMonthDropdown, setShowMonthDropdown] = useState(false);

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const getDaysInMonth = (year, month) => {
    const date = new Date(year, month, 1);
    const days = [];
    while (date.getMonth() === month) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return days;
  };

  const today = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);

  const startDay = daysInMonth[0].getDay();
  const emptyDays = Array(startDay).fill(null);
  const allDays = [...emptyDays, ...daysInMonth];

  const handleMonthChange = (monthIndex) => {
    setCurrentDate(new Date(currentYear, monthIndex, 1));
    setShowMonthDropdown(false);
  };

  return (
    <div className="flex ">
      <div className="bg-white rounded-3xl shadow-xl border-2 border-gray-200 w-full max-w-md">
        <div className="flex items-center justify-between p-6 relative">
          <h3 className="font-bold text-xl text-gray-800">Calendar</h3>

          <div className="relative">
            <div
              className="flex items-center gap-2 bg-violet-100 text-violet-800 px-4 py-2 rounded-full cursor-pointer hover:bg-violet-200 transition-colors"
              onClick={() => setShowMonthDropdown(!showMonthDropdown)}
            >
              <span className="font-medium text-sm">
                {monthNames[currentMonth]}, {currentYear}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-4 w-4 transition-transform ${showMonthDropdown ? "rotate-0" : "rotate-180"}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </div>

            {showMonthDropdown && (
              <div className="absolute top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-40">
                {monthNames.map((month, index) => (
                  <div
                    key={month}
                    onClick={() => handleMonthChange(index)}
                    className={`px-4 py-2 cursor-pointer hover:bg-violet-100 ${
                      index === currentMonth ? "font-bold text-violet-700" : "text-gray-700"
                    }`}
                  >
                    {month} {currentYear}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-7 text-center text-sm font-medium text-gray-500">
            {daysOfWeek.map((day) => (
              <div key={day} className="py-2">{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-1 mt-2">
            {allDays.map((day, index) => {
              if (!day) return <div key={index} className="w-10 h-10"></div>;

              const dateNum = day.getDate();
              const isToday =
                dateNum === today.getDate() &&
                day.getMonth() === today.getMonth() &&
                day.getFullYear() === today.getFullYear();
              const hasEvents = [8, 14, 15, 20, 21, 22, 27, 28, 29].includes(dateNum);

              return (
                <div
                  key={index}
                  className={`
                    w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer
                    ${isToday ? "bg-[#704ca4] text-white shadow-lg" : "text-gray-900 hover:bg-gray-200"}
                  `}
                >
                  <div className="flex flex-col items-center">
                    <span className="font-medium text-sm">{dateNum}</span>
                    {hasEvents && (
                      <div className="w-1 h-1 rounded-full bg-[#704ca4] mt-0.5"></div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
