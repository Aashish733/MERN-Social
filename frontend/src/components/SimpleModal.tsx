import React, { ReactNode } from "react";

interface SimpleModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const SimpleModal: React.FC<SimpleModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    
    <div
      className="fixed inset-0 bg-opacity-75 bg-black/20 backdrop-blur-sm flex justify-center items-center z-50"
      role="dialog"
      aria-modal="true"
    >
    
      <div className="bg-white rounded-lg shadow-lg  w-full max-w-sm mx-4 p-6 relative">
    
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-3xl font-bold focus:outline-none"
          aria-label="Close modal"
          autoFocus
        >
          &times;
        </button>

     
        <div className="mt-4 flex flex-col items-center">{children}</div>
      </div>
    </div>
  );
};

export default SimpleModal;
