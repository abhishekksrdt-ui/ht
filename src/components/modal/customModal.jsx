import React from "react";
import { FiX } from "react-icons/fi";

const CustomModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null; 

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
      <div className="bg-white rounded-xl shadow-lg w-[90%] sm:w-[400px] relative p-6">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 transition"
        >
          <FiX size={20} />
        </button>

        {title && (
          <h2 className="text-xl font-semibold text-gray-800 mb-4">{title}</h2>
        )}

        <div>{children}</div>
      </div>
    </div>
  );
};

export default CustomModal;
