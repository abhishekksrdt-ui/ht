import { Navigate, Outlet } from "react-router-dom";
import { MdKeyboardArrowRight, MdKeyboardArrowLeft } from "react-icons/md";
import Header from "../components/Home/Header";
import { useSelector, useDispatch } from "react-redux";
import { UiSliceActions } from "../store/ui/UiSlice";
import Sidebar from "../components/sidebar/Sidebar";

const RootLayout = () => {
  const { isHovered, isPinned } = useSelector((state) => state.ui);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const dispatch = useDispatch();

  const expanded = isHovered || isPinned;

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleClick = () => {
    dispatch(UiSliceActions.setIsPinned(!isPinned));
  };

 

  return (
    <div>
      <Header />

      <button
        type="button"
        onClick={handleClick}
        className={`fixed z-50 transition-all duration-400 cursor-pointer top-[205px] ${
          expanded ? `left-[212px]` : `left-[72px]`
        }`}
      >
        {expanded ? (
          <MdKeyboardArrowLeft
            color="gray"
            className="bg-white rounded-full border border-gray-300 shadow-xl"
            size={25}
          />
        ) : (
          <MdKeyboardArrowRight
            className="bg-white border border-gray-300 rounded-full shadow-xl"
            color="gray"
            size={25}
          />
        )}
      </button>

      <div className="flex flex-1  gap-10 overflow-hidden">
        <Sidebar expanded={expanded} />
       
        <main
          className={`flex-1 p-5 overflow-y-auto transition-all duration-400 ${
            isPinned ? "ml-[150px]" : ""
          }`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default RootLayout;
